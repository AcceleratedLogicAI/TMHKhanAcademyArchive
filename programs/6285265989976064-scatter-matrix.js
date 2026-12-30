enableContextMenu();

background(0);
var PRIMARY_COLOR = color(255);

var data = {
    "information" : {
        "cell_num" : "72" ,
        "attribute_num" : "9" ,
        "attributes" : [
            "cell_name" ,
            "cell_type" ,
            "delay_modifier_f" ,
            "delay_f" ,
            "power_domain_i" ,
            "capacitance_f" ,
            "leakage_power_f" ,
            "area_f" ,
            "max_capacitance_f"
        ]
    } ,
    "cells" : [
        {
            "cell_name" : "and_1" ,
            "cell_type" : "and" ,
            "delay_modifier_f" : "4.106773" ,
            "delay_f" : "0.083529" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.001751" ,
            "leakage_power_f" : "0.008245" ,
            "area_f" : "6.256000" ,
            "max_capacitance_f" : "0.130930"
        } ,
        {
            "cell_name" : "and_2" ,
            "cell_type" : "and" ,
            "delay_modifier_f" : "2.542936" ,
            "delay_f" : "0.091270" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.001374" ,
            "leakage_power_f" : "0.007530" ,
            "area_f" : "6.256000" ,
            "max_capacitance_f" : "0.178538"
        } ,
        {
            "cell_name" : "and_3" ,
            "cell_type" : "and" ,
            "delay_modifier_f" : "1.220218" ,
            "delay_f" : "0.135449" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.002707" ,
            "leakage_power_f" : "0.007470" ,
            "area_f" : "7.507200" ,
            "max_capacitance_f" : "0.341502"
        } ,
        {
            "cell_name" : "and_4" ,
            "cell_type" : "and" ,
            "delay_modifier_f" : "0.647930" ,
            "delay_f" : "0.112303" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.006222" ,
            "leakage_power_f" : "0.011325" ,
            "area_f" : "8.758400" ,
            "max_capacitance_f" : "0.605173"
        } ,
        {
            "cell_name" : "and_5" ,
            "cell_type" : "and" ,
            "delay_modifier_f" : "4.679906" ,
            "delay_f" : "0.105676" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.000384" ,
            "leakage_power_f" : "0.007910" ,
            "area_f" : "6.256000" ,
            "max_capacitance_f" : "0.103465"
        } ,
        {
            "cell_name" : "and_6" ,
            "cell_type" : "and" ,
            "delay_modifier_f" : "2.848573" ,
            "delay_f" : "0.115991" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.000302" ,
            "leakage_power_f" : "0.007225" ,
            "area_f" : "6.256000" ,
            "max_capacitance_f" : "0.138255"
        } ,
        {
            "cell_name" : "and_7" ,
            "cell_type" : "and" ,
            "delay_modifier_f" : "1.368938" ,
            "delay_f" : "0.170240" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.000578" ,
            "leakage_power_f" : "0.007165" ,
            "area_f" : "7.507200" ,
            "max_capacitance_f" : "0.263682"
        } ,
        {
            "cell_name" : "and_8" ,
            "cell_type" : "and" ,
            "delay_modifier_f" : "0.726764" ,
            "delay_f" : "0.143678" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.001284" ,
            "leakage_power_f" : "0.010810" ,
            "area_f" : "8.758400" ,
            "max_capacitance_f" : "0.466013"
        } ,
        {
            "cell_name" : "buf_1" ,
            "cell_type" : "buf" ,
            "delay_modifier_f" : "3.103700" ,
            "delay_f" : "0.050582" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.000070" ,
            "leakage_power_f" : "0.010475" ,
            "area_f" : "3.753600" ,
            "max_capacitance_f" : "0.148325"
        } ,
        {
            "cell_name" : "buf_10" ,
            "cell_type" : "buf" ,
            "delay_modifier_f" : "0.286654" ,
            "delay_f" : "0.130588" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.004172" ,
            "leakage_power_f" : "0.063190" ,
            "area_f" : "27.526400" ,
            "max_capacitance_f" : "5.000000"
        } ,
        {
            "cell_name" : "buf_11" ,
            "cell_type" : "buf" ,
            "delay_modifier_f" : "1.382162" ,
            "delay_f" : "0.108518" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.000626" ,
            "leakage_power_f" : "0.008275" ,
            "area_f" : "5.004800" ,
            "max_capacitance_f" : "0.276499"
        } ,
        {
            "cell_name" : "buf_12" ,
            "cell_type" : "buf" ,
            "delay_modifier_f" : "0.715593" ,
            "delay_f" : "0.138783" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.000937" ,
            "leakage_power_f" : "0.011160" ,
            "area_f" : "7.507200" ,
            "max_capacitance_f" : "0.484324"
        } ,
        {
            "cell_name" : "buf_13" ,
            "cell_type" : "buf" ,
            "delay_modifier_f" : "0.497107" ,
            "delay_f" : "0.115024" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.001505" ,
            "leakage_power_f" : "0.021400" ,
            "area_f" : "11.260800" ,
            "max_capacitance_f" : "0.676584"
        } ,
        {
            "cell_name" : "buf_14" ,
            "cell_type" : "buf" ,
            "delay_modifier_f" : "0.403160" ,
            "delay_f" : "0.120169" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.002075" ,
            "leakage_power_f" : "0.032490" ,
            "area_f" : "15.014400" ,
            "max_capacitance_f" : "5.000000"
        } ,
        {
            "cell_name" : "buf_2" ,
            "cell_type" : "buf" ,
            "delay_modifier_f" : "0.251590" ,
            "delay_f" : "0.100173" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.014363" ,
            "leakage_power_f" : "0.044650" ,
            "area_f" : "20.019200" ,
            "max_capacitance_f" : "5.000000"
        } ,
        {
            "cell_name" : "buf_3" ,
            "cell_type" : "buf" ,
            "delay_modifier_f" : "0.260320" ,
            "delay_f" : "0.105010" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.019760" ,
            "leakage_power_f" : "0.066365" ,
            "area_f" : "27.526400" ,
            "max_capacitance_f" : "5.000000"
        } ,
        {
            "cell_name" : "buf_4" ,
            "cell_type" : "buf" ,
            "delay_modifier_f" : "1.229215" ,
            "delay_f" : "0.085861" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.002951" ,
            "leakage_power_f" : "0.008695" ,
            "area_f" : "5.004800" ,
            "max_capacitance_f" : "0.355234"
        } ,
        {
            "cell_name" : "buf_5" ,
            "cell_type" : "buf" ,
            "delay_modifier_f" : "0.640621" ,
            "delay_f" : "0.107795" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.004474" ,
            "leakage_power_f" : "0.011750" ,
            "area_f" : "7.507200" ,
            "max_capacitance_f" : "0.628062"
        } ,
        {
            "cell_name" : "buf_6" ,
            "cell_type" : "buf" ,
            "delay_modifier_f" : "0.446393" ,
            "delay_f" : "0.089349" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.007167" ,
            "leakage_power_f" : "0.022525" ,
            "area_f" : "11.260800" ,
            "max_capacitance_f" : "0.879831"
        } ,
        {
            "cell_name" : "buf_7" ,
            "cell_type" : "buf" ,
            "delay_modifier_f" : "0.360851" ,
            "delay_f" : "0.093246" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.009863" ,
            "leakage_power_f" : "0.034080" ,
            "area_f" : "15.014400" ,
            "max_capacitance_f" : "5.000000"
        } ,
        {
            "cell_name" : "buf_8" ,
            "cell_type" : "buf" ,
            "delay_modifier_f" : "3.503493" ,
            "delay_f" : "0.063439" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.000046" ,
            "leakage_power_f" : "0.009990" ,
            "area_f" : "3.753600" ,
            "max_capacitance_f" : "0.116282"
        } ,
        {
            "cell_name" : "buf_9" ,
            "cell_type" : "buf" ,
            "delay_modifier_f" : "0.280812" ,
            "delay_f" : "0.128650" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.003029" ,
            "leakage_power_f" : "0.042530" ,
            "area_f" : "20.019200" ,
            "max_capacitance_f" : "5.000000"
        } ,
        {
            "cell_name" : "nand_1" ,
            "cell_type" : "nand" ,
            "delay_modifier_f" : "3.426142" ,
            "delay_f" : "0.013320" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.000899" ,
            "leakage_power_f" : "0.011265" ,
            "area_f" : "3.753600" ,
            "max_capacitance_f" : "0.188609"
        } ,
        {
            "cell_name" : "nand_2" ,
            "cell_type" : "nand" ,
            "delay_modifier_f" : "1.938325" ,
            "delay_f" : "0.014552" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.004120" ,
            "leakage_power_f" : "0.021545" ,
            "area_f" : "6.256000" ,
            "max_capacitance_f" : "0.334177"
        } ,
        {
            "cell_name" : "nand_3" ,
            "cell_type" : "nand" ,
            "delay_modifier_f" : "1.061595" ,
            "delay_f" : "0.014833" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.003591" ,
            "leakage_power_f" : "0.041445" ,
            "area_f" : "11.260800" ,
            "max_capacitance_f" : "0.594187"
        } ,
        {
            "cell_name" : "nand_4" ,
            "cell_type" : "nand" ,
            "delay_modifier_f" : "0.661296" ,
            "delay_f" : "0.016323" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.014194" ,
            "leakage_power_f" : "0.082095" ,
            "area_f" : "20.019200" ,
            "max_capacitance_f" : "1.043711"
        } ,
        {
            "cell_name" : "nand_5" ,
            "cell_type" : "nand" ,
            "delay_modifier_f" : "4.049380" ,
            "delay_f" : "0.013953" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.000190" ,
            "leakage_power_f" : "0.010790" ,
            "area_f" : "3.753600" ,
            "max_capacitance_f" : "0.147410"
        } ,
        {
            "cell_name" : "nand_6" ,
            "cell_type" : "nand" ,
            "delay_modifier_f" : "2.268796" ,
            "delay_f" : "0.015299" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.002208" ,
            "leakage_power_f" : "0.020590" ,
            "area_f" : "6.256000" ,
            "max_capacitance_f" : "0.259104"
        } ,
        {
            "cell_name" : "nand_7" ,
            "cell_type" : "nand" ,
            "delay_modifier_f" : "1.212080" ,
            "delay_f" : "0.016927" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.000756" ,
            "leakage_power_f" : "0.039610" ,
            "area_f" : "11.260800" ,
            "max_capacitance_f" : "0.455027"
        } ,
        {
            "cell_name" : "nand_8" ,
            "cell_type" : "nand" ,
            "delay_modifier_f" : "0.747641" ,
            "delay_f" : "0.019830" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.007016" ,
            "leakage_power_f" : "0.078415" ,
            "area_f" : "20.019200" ,
            "max_capacitance_f" : "0.804758"
        } ,
        {
            "cell_name" : "nor_1" ,
            "cell_type" : "nor" ,
            "delay_modifier_f" : "2.408800" ,
            "delay_f" : "0.014695" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.000930" ,
            "leakage_power_f" : "0.011515" ,
            "area_f" : "3.753600" ,
            "max_capacitance_f" : "0.099802"
        } ,
        {
            "cell_name" : "nor_2" ,
            "cell_type" : "nor" ,
            "delay_modifier_f" : "1.225494" ,
            "delay_f" : "0.014913" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.001846" ,
            "leakage_power_f" : "0.021320" ,
            "area_f" : "6.256000" ,
            "max_capacitance_f" : "0.162974"
        } ,
        {
            "cell_name" : "nor_3" ,
            "cell_type" : "nor" ,
            "delay_modifier_f" : "0.663612" ,
            "delay_f" : "0.015457" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.003685" ,
            "leakage_power_f" : "0.042290" ,
            "area_f" : "11.260800" ,
            "max_capacitance_f" : "0.288401"
        } ,
        {
            "cell_name" : "nor_4" ,
            "cell_type" : "nor" ,
            "delay_modifier_f" : "0.400572" ,
            "delay_f" : "0.018730" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.014317" ,
            "leakage_power_f" : "0.082335" ,
            "area_f" : "20.019200" ,
            "max_capacitance_f" : "0.488901"
        } ,
        {
            "cell_name" : "nor_5" ,
            "cell_type" : "nor" ,
            "delay_modifier_f" : "2.713461" ,
            "delay_f" : "0.015926" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.000195" ,
            "leakage_power_f" : "0.011045" ,
            "area_f" : "3.753600" ,
            "max_capacitance_f" : "0.075999"
        } ,
        {
            "cell_name" : "nor_6" ,
            "cell_type" : "nor" ,
            "delay_modifier_f" : "1.375097" ,
            "delay_f" : "0.015867" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.002239" ,
            "leakage_power_f" : "0.020370" ,
            "area_f" : "6.256000" ,
            "max_capacitance_f" : "0.122691"
        } ,
        {
            "cell_name" : "nor_7" ,
            "cell_type" : "nor" ,
            "delay_modifier_f" : "0.741725" ,
            "delay_f" : "0.016404" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.000778" ,
            "leakage_power_f" : "0.040340" ,
            "area_f" : "11.260800" ,
            "max_capacitance_f" : "0.215159"
        } ,
        {
            "cell_name" : "nor_8" ,
            "cell_type" : "nor" ,
            "delay_modifier_f" : "0.443472" ,
            "delay_f" : "0.019123" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.001650" ,
            "leakage_power_f" : "0.078475" ,
            "area_f" : "20.019200" ,
            "max_capacitance_f" : "0.368052"
        } ,
        {
            "cell_name" : "not_1" ,
            "cell_type" : "not" ,
            "delay_modifier_f" : "2.485269" ,
            "delay_f" : "0.010562" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.000910" ,
            "leakage_power_f" : "0.011180" ,
            "area_f" : "3.753600" ,
            "max_capacitance_f" : "0.206004"
        } ,
        {
            "cell_name" : "not_10" ,
            "cell_type" : "not" ,
            "delay_modifier_f" : "0.231391" ,
            "delay_f" : "0.014695" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.003027" ,
            "leakage_power_f" : "0.155770" ,
            "area_f" : "20.019200" ,
            "max_capacitance_f" : "1.486826"
        } ,
        {
            "cell_name" : "not_11" ,
            "cell_type" : "not" ,
            "delay_modifier_f" : "1.366080" ,
            "delay_f" : "0.010160" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.000375" ,
            "leakage_power_f" : "0.020730" ,
            "area_f" : "3.753600" ,
            "max_capacitance_f" : "0.295725"
        } ,
        {
            "cell_name" : "not_12" ,
            "cell_type" : "not" ,
            "delay_modifier_f" : "0.735324" ,
            "delay_f" : "0.011842" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.000748" ,
            "leakage_power_f" : "0.041815" ,
            "area_f" : "6.256000" ,
            "max_capacitance_f" : "0.493479"
        } ,
        {
            "cell_name" : "not_13" ,
            "cell_type" : "not" ,
            "delay_modifier_f" : "0.501834" ,
            "delay_f" : "0.012042" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.001127" ,
            "leakage_power_f" : "0.061605" ,
            "area_f" : "8.758400" ,
            "max_capacitance_f" : "0.681162"
        } ,
        {
            "cell_name" : "not_14" ,
            "cell_type" : "not" ,
            "delay_modifier_f" : "0.379623" ,
            "delay_f" : "0.011691" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.001505" ,
            "leakage_power_f" : "0.081845" ,
            "area_f" : "11.260800" ,
            "max_capacitance_f" : "0.899058"
        } ,
        {
            "cell_name" : "not_2" ,
            "cell_type" : "not" ,
            "delay_modifier_f" : "0.243733" ,
            "delay_f" : "0.012567" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.010767" ,
            "leakage_power_f" : "0.126590" ,
            "area_f" : "16.265600" ,
            "max_capacitance_f" : "1.570139"
        } ,
        {
            "cell_name" : "not_3" ,
            "cell_type" : "not" ,
            "delay_modifier_f" : "0.208123" ,
            "delay_f" : "0.014109" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.014361" ,
            "leakage_power_f" : "0.163030" ,
            "area_f" : "20.019200" ,
            "max_capacitance_f" : "1.860361"
        } ,
        {
            "cell_name" : "not_4" ,
            "cell_type" : "not" ,
            "delay_modifier_f" : "1.210708" ,
            "delay_f" : "0.009590" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.001791" ,
            "leakage_power_f" : "0.021670" ,
            "area_f" : "3.753600" ,
            "max_capacitance_f" : "0.375376"
        } ,
        {
            "cell_name" : "not_5" ,
            "cell_type" : "not" ,
            "delay_modifier_f" : "0.655061" ,
            "delay_f" : "0.010765" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.003578" ,
            "leakage_power_f" : "0.043735" ,
            "area_f" : "6.256000" ,
            "max_capacitance_f" : "0.630808"
        } ,
        {
            "cell_name" : "not_6" ,
            "cell_type" : "not" ,
            "delay_modifier_f" : "0.449419" ,
            "delay_f" : "0.010846" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.005373" ,
            "leakage_power_f" : "0.064495" ,
            "area_f" : "8.758400" ,
            "max_capacitance_f" : "0.871592"
        } ,
        {
            "cell_name" : "not_7" ,
            "cell_type" : "not" ,
            "delay_modifier_f" : "0.339520" ,
            "delay_f" : "0.010894" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.007167" ,
            "leakage_power_f" : "0.085800" ,
            "area_f" : "11.260800" ,
            "max_capacitance_f" : "1.152659"
        } ,
        {
            "cell_name" : "not_8" ,
            "cell_type" : "not" ,
            "delay_modifier_f" : "2.820446" ,
            "delay_f" : "0.011344" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.000195" ,
            "leakage_power_f" : "0.010720" ,
            "area_f" : "3.753600" ,
            "max_capacitance_f" : "0.163889"
        } ,
        {
            "cell_name" : "not_9" ,
            "cell_type" : "not" ,
            "delay_modifier_f" : "0.272438" ,
            "delay_f" : "0.013334" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.002268" ,
            "leakage_power_f" : "0.120805" ,
            "area_f" : "16.265600" ,
            "max_capacitance_f" : "1.223154"
        } ,
        {
            "cell_name" : "or_1" ,
            "cell_type" : "or" ,
            "delay_modifier_f" : "4.094937" ,
            "delay_f" : "0.158863" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.000661" ,
            "leakage_power_f" : "0.007895" ,
            "area_f" : "6.256000" ,
            "max_capacitance_f" : "0.119029"
        } ,
        {
            "cell_name" : "or_2" ,
            "cell_type" : "or" ,
            "delay_modifier_f" : "2.539286" ,
            "delay_f" : "0.172459" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.000501" ,
            "leakage_power_f" : "0.007570" ,
            "area_f" : "6.256000" ,
            "max_capacitance_f" : "0.185862"
        } ,
        {
            "cell_name" : "or_3" ,
            "cell_type" : "or" ,
            "delay_modifier_f" : "1.275427" ,
            "delay_f" : "0.250952" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.000961" ,
            "leakage_power_f" : "0.007680" ,
            "area_f" : "6.256000" ,
            "max_capacitance_f" : "0.336008"
        } ,
        {
            "cell_name" : "or_4" ,
            "cell_type" : "or" ,
            "delay_modifier_f" : "0.668447" ,
            "delay_f" : "0.222572" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.002761" ,
            "leakage_power_f" : "0.011755" ,
            "area_f" : "8.758400" ,
            "max_capacitance_f" : "0.574045"
        } ,
        {
            "cell_name" : "or_5" ,
            "cell_type" : "or" ,
            "delay_modifier_f" : "4.676942" ,
            "delay_f" : "0.208980" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.000180" ,
            "leakage_power_f" : "0.007510" ,
            "area_f" : "6.256000" ,
            "max_capacitance_f" : "0.095225"
        } ,
        {
            "cell_name" : "or_6" ,
            "cell_type" : "or" ,
            "delay_modifier_f" : "2.874968" ,
            "delay_f" : "0.225131" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.000130" ,
            "leakage_power_f" : "0.007215" ,
            "area_f" : "6.256000" ,
            "max_capacitance_f" : "0.145579"
        } ,
        {
            "cell_name" : "or_7" ,
            "cell_type" : "or" ,
            "delay_modifier_f" : "1.459255" ,
            "delay_f" : "0.326597" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.000232" ,
            "leakage_power_f" : "0.007340" ,
            "area_f" : "6.256000" ,
            "max_capacitance_f" : "0.262766"
        } ,
        {
            "cell_name" : "or_8" ,
            "cell_type" : "or" ,
            "delay_modifier_f" : "0.765571" ,
            "delay_f" : "0.297370" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.000600" ,
            "leakage_power_f" : "0.011220" ,
            "area_f" : "8.758400" ,
            "max_capacitance_f" : "0.444041"
        } ,
        {
            "cell_name" : "xnor_1" ,
            "cell_type" : "xnor" ,
            "delay_modifier_f" : "3.737272" ,
            "delay_f" : "0.026800" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.002293" ,
            "leakage_power_f" : "0.021730" ,
            "area_f" : "8.758400" ,
            "max_capacitance_f" : "0.080576"
        } ,
        {
            "cell_name" : "xnor_2" ,
            "cell_type" : "xnor" ,
            "delay_modifier_f" : "2.171228" ,
            "delay_f" : "0.030284" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.012014" ,
            "leakage_power_f" : "0.041800" ,
            "area_f" : "16.265600" ,
            "max_capacitance_f" : "0.139170"
        } ,
        {
            "cell_name" : "xnor_3" ,
            "cell_type" : "xnor" ,
            "delay_modifier_f" : "1.313679" ,
            "delay_f" : "0.034678" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.023310" ,
            "leakage_power_f" : "0.080700" ,
            "area_f" : "27.526400" ,
            "max_capacitance_f" : "0.238963"
        } ,
        {
            "cell_name" : "xnor_4" ,
            "cell_type" : "xnor" ,
            "delay_modifier_f" : "4.363197" ,
            "delay_f" : "0.029789" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.000500" ,
            "leakage_power_f" : "0.020840" ,
            "area_f" : "8.758400" ,
            "max_capacitance_f" : "0.058604"
        } ,
        {
            "cell_name" : "xnor_5" ,
            "cell_type" : "xnor" ,
            "delay_modifier_f" : "2.521067" ,
            "delay_f" : "0.033149" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.006749" ,
            "leakage_power_f" : "0.040110" ,
            "area_f" : "16.265600" ,
            "max_capacitance_f" : "0.107127"
        } ,
        {
            "cell_name" : "xnor_6" ,
            "cell_type" : "xnor" ,
            "delay_modifier_f" : "1.509089" ,
            "delay_f" : "0.037906" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.013091" ,
            "leakage_power_f" : "0.077395" ,
            "area_f" : "27.526400" ,
            "max_capacitance_f" : "0.183115"
        } ,
        {
            "cell_name" : "xor_1" ,
            "cell_type" : "xor" ,
            "delay_modifier_f" : "2.358957" ,
            "delay_f" : "0.115069" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.001469" ,
            "leakage_power_f" : "0.021105" ,
            "area_f" : "8.758400" ,
            "max_capacitance_f" : "0.088816"
        } ,
        {
            "cell_name" : "xor_2" ,
            "cell_type" : "xor" ,
            "delay_modifier_f" : "1.321310" ,
            "delay_f" : "0.133496" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.002945" ,
            "leakage_power_f" : "0.043425" ,
            "area_f" : "16.265600" ,
            "max_capacitance_f" : "0.148325"
        } ,
        {
            "cell_name" : "xor_3" ,
            "cell_type" : "xor" ,
            "delay_modifier_f" : "0.713737" ,
            "delay_f" : "0.142987" ,
            "power_domain_i" : "2" ,
            "capacitance_f" : "0.019474" ,
            "leakage_power_f" : "0.084100" ,
            "area_f" : "27.526400" ,
            "max_capacitance_f" : "0.247202"
        } ,
        {
            "cell_name" : "xor_4" ,
            "cell_type" : "xor" ,
            "delay_modifier_f" : "2.677704" ,
            "delay_f" : "0.152288" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.000317" ,
            "leakage_power_f" : "0.020220" ,
            "area_f" : "8.758400" ,
            "max_capacitance_f" : "0.067759"
        } ,
        {
            "cell_name" : "xor_5" ,
            "cell_type" : "xor" ,
            "delay_modifier_f" : "1.513908" ,
            "delay_f" : "0.172771" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.006369" ,
            "leakage_power_f" : "0.041625" ,
            "area_f" : "16.265600" ,
            "max_capacitance_f" : "0.114451"
        } ,
        {
            "cell_name" : "xor_6" ,
            "cell_type" : "xor" ,
            "delay_modifier_f" : "0.823727" ,
            "delay_f" : "0.185712" ,
            "power_domain_i" : "1" ,
            "capacitance_f" : "0.011915" ,
            "leakage_power_f" : "0.080585" ,
            "area_f" : "27.526400" ,
            "max_capacitance_f" : "0.190440"
        }
    ]
};
var attrs = [
    "delay_modifier_f" ,
    "delay_f" ,
    "power_domain_i" ,
    "capacitance_f" ,
    "leakage_power_f" ,
    "area_f" ,
    "max_capacitance_f"
];

// https://colorswall.com/palette/171299
function GateColor(gate_name) {
    switch(gate_name) {
        case "not": return color(255, 105, 97);
        case "buf": return color(255, 180, 128);
        case "or": return color(248, 342, 141);
        case "nor": return color(8966, 214, 164);
        case "and": return color(8, 202, 209);
        case "nand": return color(89, 173, 246);
        case "xor": return color(157, 148, 255);
        case "xnor": return color(199, 128, 232);
    }
}

var gates = "not buf or nor and nand xor xnor".split(" ");
for (var i = 0; i < gates.length; ++i) {
    var gate = gates[i];
    fill(GateColor(gate));
    text(gate, 50+~~(i/4)*25, (i%4)*10+20);
}

function f(xa, ya, w, h){
    var xlo = +data.cells[0][xa];
    var xhi = +data.cells[0][xa];
    var ylo = +data.cells[0][ya];
    var yhi = +data.cells[0][ya];
    for (var i = 0; i < data.cells.length; ++i) {
        var C = data.cells[i];
        var x = +C[xa];
        var y = +C[ya];
        xlo = min(xlo, x);
        xhi = max(xhi, x);
        
        ylo = min(ylo, y);
        yhi = max(yhi, y);
    }
    noFill();
    stroke(PRIMARY_COLOR);
    rect(0, 0, w, h);
    noStroke();
    for (var i = 0; i < data.cells.length; ++i) {
        var C = data.cells[i];
        var x = C[xa];
        var y = C[ya];
        var xp = (x - xlo) / (xhi - xlo);
        var yp = (y - ylo) / (yhi - ylo);
        // xp = Math.pow(xp, 0.2);
        // yp = Math.pow(yp, 0.2);
        pushMatrix();
        translate(xp*w, (1-yp)*h);
        var c = GateColor(C.cell_type);
        fill(lerpColor(c, color(255, 0), 0.5));
        stroke(c);
        ellipse(0, 0, 5, 5);
        
        // text(C.cell_name, 0, 0);
        
        popMatrix();
    }
    // text([xlo, xhi, ylo, yhi].join(" "), 50, 200);
}
noStroke();
fill(0);
var N = attrs.length;
textAlign(CENTER, CENTER);
for (var i = 0; i < attrs.length; ++i) {
    var xa = attrs[i];
    fill(PRIMARY_COLOR);
    pushMatrix();
    translate(40 + (i + 0.5) * 80, 575);
    scale(0.8, 1);
    text(xa.replaceAll("_", " "), 0, 0);
    popMatrix();
    pushMatrix();
    translate(25, (i + 0.5) * 80);
    rotate(-90);
    scale(0.8, 1);
    text(xa.replaceAll("_", " "), 0, 0);
    popMatrix();
    for (var j = 0; j < attrs.length; ++j) {
        if (i === j) { continue; }
        var ya = attrs[j];
        pushMatrix();
        translate(40 + i * 80, j * 80);
        f(xa, ya, 70, 70);
        popMatrix();
    }
}