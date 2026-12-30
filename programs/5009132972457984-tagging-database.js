CREATE TABLE skills (
  skillid    INTEGER PRIMARY KEY, 
  name  TEXT
);

CREATE TABLE tags (
    tagid   INTEGER PRIMARY KEY,
    name TEXT
);

CREATE TABLE tagmaps (
  skillid INTEGER,
  tagid INTEGER,
  FOREIGN KEY(skillid) REFERENCES skills(skillid),
  FOREIGN KEY (tagid) REFERENCES tags(tagid)
);

INSERT INTO tags VALUES (1, "Bronze");
INSERT INTO tags VALUES (2, "HS");
INSERT INTO tags VALUES (3, "Shaping");
INSERT INTO tags VALUES (4, "Silver");
INSERT INTO tags VALUES (5, "BHS");
INSERT INTO tags VALUES (6, "Gold");
INSERT INTO tags VALUES (7, "Roll");

INSERT INTO skills VALUES (1, "Front Roll Down Cheese");
INSERT INTO tagmaps SELECT skills.skillid, tags.tagid FROM skills, tags WHERE tags.name="Bronze" AND skills.name="Front Roll Down Cheese";
INSERT INTO tagmaps SELECT skills.skillid, tags.tagid FROM skills, tags WHERE tags.name="Roll" AND skills.name="Front Roll Down Cheese";

SELECT tags.name FROM tagmaps, skills, tags ON tagmaps.skillid=1 AND tags.tagid = tagmaps.tagid;