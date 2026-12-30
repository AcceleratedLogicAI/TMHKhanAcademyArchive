<!DOCTYPE html>
<!-- I HAVE FOUND POWER TOOLS TO DESTROY CSP WITH !!! well its not just csp, its actually through firewalls but its so cool you can just tunnel through csp with webrtc <3 -->

<!-- CONNECTION PROTOCOL
There are two tabs to connect: T1 and T2, <> are buttons to click, () are directions to follow
#1  T1 <generate> (copy offer result)
#2  T2 (paste offer result into offer) <answer>
#3  T2 (copy answer result)
#4  T1 (paste answer result into answer) <answer-parse>
#5  T2 (copy ice result)    (note: you can do it from either end)
#6  T1 (paste ice result into read ice) <readIce-parse>
#7  if done correctly, send should be re-enabled and you can do <send> now
-->

<html>
    <head>
        <meta charset="utf-8">
        <title>WebRTC test</title>
        <style>
            tr > td > textarea {
                font-size: 6px;
                width: 40em;
                height: 8em;
                padding: 0;
                resize: none;
            }
        </style>
    </head>
    <body>
        <table>
            <tr>
                <td>offer</td>
                <td><textarea id="offer"></textarea></td>
                <td>
                    <button id="_g" onclick="createOffer()">generate</button>
                    <button id="_a" onclick="answerOffer()">answer</button>
                </td>
            </tr>
            <tr>
                <td>ice</td>
                <td><textarea id="ice"></textarea></td>
            </tr>
            <tr>
                <td>answer</td>
                <td><textarea id="answer"></textarea></td>
                <td><button id="_p" onclick="parseAnswer()">parse</button></td>
            </tr>
            <tr>
                <td>read ice</td>
                <td><textarea id="ice2"></textarea></td>
                <td><button id="_i" onclick="parseIce()">parse</button></td>
            </tr>
            <tr>
                <td>send</td>
                <td><textarea id="send"></textarea></td>
                <td><button id="_s" onclick="sendMessage()">send</button></td>
            </tr>
        </table>
        
        <script defer>
            var output = document.createElement("textarea");
            output.placeholder = "output"
            document.body.append(output);
            
            var $GEN = document.getElementById("_g");
            var $ANS = document.getElementById("_a");
            var $PRA = document.getElementById("_p");
            var $PRI = document.getElementById("_i");
            var $SEN = document.getElementById("_s");
            
            $PRA.disabled = $PRI.disabled = $SEN.disabled = true;
            
            var $ICE = document.getElementById("ice");
            var $ICE2 = document.getElementById("ice2");
            var $OFFER = document.getElementById("offer");
            var $ANSWER = document.getElementById("answer");
            var $SEND = document.getElementById("send");
            
            var pc, ch;
            function startRtcPeerConnection(){
                $GEN.disabled = $ANS.disabled = true;
                
                if(pc) return output.value = "RTCPeerConnection Exists";
                pc = new RTCPeerConnection();
                pc.onconnectionstatechange = function(){
                    output.value = pc.connectionState;
                };
                pc.onicecandidate = function(e){
                    const message = {
                        type: 'candidate',
                        candidate: null,
                    };
                    if (e.candidate) {
                        message.candidate = e.candidate.candidate;
                        message.sdpMid = e.candidate.sdpMid;
                        message.sdpMLineIndex = e.candidate.sdpMLineIndex;
                        $ICE.value = JSON.stringify(message);
                    }
                    console.log("ICE", JSON.stringify(message));
                };
                ch = pc.createDataChannel("tunnel", {negotiated: true, id:727});
                $SEND.disabled = true;
                ch.onopen = function(){
                    // ch.send("HI");
                    $SEND.disabled = $SEN.disabled = false;
                };
                ch.onmessage = function(e){
                    // console.log(e);
                    output.value = "[Received] " + e.data;
                };
            }
            function createOffer(){
                $PRA.disabled = false;
                startRtcPeerConnection();
            
                pc.createOffer().then(function(offer){
                    console.log("OFFER", JSON.stringify(offer));
                    $OFFER.value = JSON.stringify(offer);
                    pc.setLocalDescription(offer);
                });
            }
            function answerOffer(){
                startRtcPeerConnection();
                
                pc.setRemoteDescription(JSON.parse($OFFER.value)).then(function(){
                    pc.createAnswer().then(function(answer){
                        $ANSWER.value = JSON.stringify(answer);
                        pc.setLocalDescription(answer);
                    });
                });
            }
            function parseAnswer(){
                $PRA.disabled = true;
                $PRI.disabled = false;
                pc.setRemoteDescription(JSON.parse($ANSWER.value));
            }
            function parseIce(){
                $PRI.disabled = true;
                if (!pc){
                    console.error('no peerconnection');
                    return;
                }
                let candidate = JSON.parse($ICE2.value)
                pc.addIceCandidate(candidate.candidate ? candidate : null).then(function(){
                    $ICE2.disabled = true;
                });
            }
            function sendMessage(){
                console.log($SEND.value);
                ch.send($SEND.value);
                $SEND.value = "";
            }
        </script>
    </body>
</html>