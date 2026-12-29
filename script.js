const familyTree = {
  id: "govind-bhat-1",
  name: "Govind Bhat",
  subtitle: "Earliest named ancestor",
  note: "The trunk of the scanned tree begins here and continues through priestly generations connected with Mulvir temple in Pernem, Goa.",
  tags: ["Mulvir", "Pernem", "Priestly lineage"],
  children: [
    {
      id: "purushottam-bhat-1",
      name: "Purushottam Bhat",
      children: [
        {
          id: "govind-bhat-2",
          name: "Govind Bhat",
          children: [
            {
              id: "purushottam-bhat-2",
              name: "Purushottam Bhat",
              children: [
                {
                  id: "hari-bhat-1",
                  name: "Hari Bhat",
                  subtitle: "Temple priest lineage",
                  tags: ["Mulvir", "Priest", "Kowad"],
                  children: [
                    {
                      id: "purushottam-bapu",
                      name: "Purushottam / Bapu Bhat",
                      subtitle: "Father of Narayan Bhat",
                      note: "The handwritten chart calls this ancestor Purushottam or Bapu Bhat. A later Bapu Bhat appears as the father of Anant Bhat and Sitaram.",
                      children: [
                        { id: "govind-bhat-side", name: "Govind Bhat", tags: ["Side branch"] },
                        {
                          id: "narayan-bhat",
                          name: "Narayan Bhat",
                          children: [
                            {
                              id: "hari-bhat-2",
                              name: "Hari Bhat",
                              subtitle: "Three main branches",
                              tags: ["Branch point"],
                              children: [
                                {
                                  id: "purushottam-branch",
                                  name: "Purushottam Bhat",
                                  children: [
                                    {
                                      id: "bapu-bhat",
                                      name: "Babu / Bapu Bhat",
                                      subtitle: "Father of Anant and Sitaram",
                                      note: "Family accounts associate Babu Bhat, also called Bapu Bhat, with Surveyor Street in Bangalore. Shrikrishna Joshi thinks he and several cousins may have worked in the government surveying department. He plans to check this with Babu Bhat's grandchildren.",
                                      tags: ["Bangalore", "Surveyor Street", "Oral history", "Awaiting confirmation"],
                                      children: [
                                        {
                                          id: "anant-bhat",
                                          name: "Anant Bhat",
                                          children: [
                                            { id: "sripad", name: "Sripad" },
                                            { id: "vitthal", name: "Vitthal" },
                                            {
                                              id: "shamrao",
                                              name: "Shamrao",
                                              children: [
                                                {
                                                  id: "raghunath",
                                                  name: "Raghunath",
                                                  children: [
                                                    { id: "ashok", name: "Ashok Joshi", children: [
                                                      { id: "ashutosh", name: "Ashutosh", subtitle: "Son of Ashok Joshi" },
                                                    ] },
                                                    { id: "anand", name: "Anand" },
                                                    { id: "arun", name: "Arun", children: [{ id: "shirish", name: "Shirish" }] },
                                                  ],
                                                },
                                                { id: "narayan-shamrao", name: "Narayan", children: [{ id: "madhukar", name: "Madhukar" }] },
                                                { id: "vasudev-shamrao", name: "Vasudev" },
                                              ],
                                            },
                                            { id: "hari-anant", name: "Hari" },
                                          ],
                                        },
                                        {
                                          id: "sitaram",
                                          name: "Sitaram",
                                          subtitle: "Two marriages",
                                          wife: { name: "Gangu Bhai", label: "Second wife" },
                                          note: "Gangu Bhai was Sitaram's second wife. Their children were Balakrishna, Sundar, Yamuna Bai, Shakuntala and Dattatraya. Both sisters were older than Dattatraya. According to Sitaram's grandson Shrikrishna Joshi, Shankar was the only child of Sitaram's first marriage.",
                                          tags: ["Kowad", "Oral history"],
                                          children: [
                                            {
                                              id: "shankar",
                                              name: "Shankar",
                                              subtitle: "First marriage",
                                              note: "Shankar had four daughters. Shrikrishna Joshi remembers the youngest as Pushpa. One of the four married into the Badami family of Bangalore. The other three daughters' names are not yet recorded.",
                                              children: [
                                                { id: "shankar-daughter-1", name: "Eldest daughter", placeholder: true, subtitle: "Name not recorded", note: "Shankar's eldest daughter was one of Pushpa's three older sisters." },
                                                { id: "shankar-daughter-2", name: "Second daughter", placeholder: true, subtitle: "Name not recorded", note: "Shankar's second daughter was one of Pushpa's three older sisters." },
                                                { id: "shankar-daughter-3", name: "Third daughter", placeholder: true, subtitle: "Name not recorded", note: "Shankar's third daughter was one of Pushpa's three older sisters." },
                                                { id: "pushpa", name: "Pushpa", subtitle: "Youngest daughter", note: "Shrikrishna Joshi remembers Pushpa as the youngest of Shankar's four daughters." },
                                              ],
                                            },
                                            {
                                              id: "balakrishna",
                                              name: "Balakrishna",
                                              subtitle: "Son of Sitaram's second marriage",
                                              wife: { name: "Sharadha Bhai" },
                                              note: "Balakrishna was a son of Sitaram's second marriage and the author's great-grandfather.",
                                              tags: ["Your branch", "Mysore"],
                                              children: [
                                                {
                                                  id: "govind-rao",
                                                  name: "Govind Rao",
                                                  born: "1925",
                                                  subtitle: "Your grandfather",
                                                  wife: { name: "Vijaya Bhai", maidenName: "Padma Bhai", born: "1929", died: "2007", hometown: "Bidadi or Chanapatana" },
                                                  married: "around 1949",
                                                  note: "Govind Rao married Padma Bhai around 1949 and gave her the name Vijaya Bhai. Family accounts place her hometown in either Bidadi or Chanapatana. Govind Rao moved to Mysore. His seven children, from eldest to youngest, were Seetaram, Pushpa, Umashankar, Nagaraj, Jayanti, Shashidhar and Sumati.",
                                                  tags: ["Your branch", "Mysore", "Added history"],
                                                  children: [
                                                    {
                                                      id: "seetaram-govind-rao",
                                                      name: "Seetaram",
                                                      born: "1949",
                                                      died: "2014",
                                                      subtitle: "Oldest son",
                                                      wife: { name: "Meena", hometown: "Belagavi" },
                                                      married: "around 1981",
                                                      note: "Seetaram, Govind Rao's eldest child, married Meena from Belagavi around 1981. His sons are Abhijit Seetaram and Avinash Seetaram.",
                                                      tags: ["Your branch", "Mysore"],
                                                      children: [
                                                        {
                                                          id: "abhijith-seetaram",
                                                          name: "Abhijit Seetaram",
                                                          born: "1982",
                                                          subtitle: "Oldest son",
                                                          wife: { name: "Vijashree", hometown: "Mysore" },
                                                          married: "2016",
                                                          note: "Abhijit Seetaram married Vijashree from Mysore in 2016.",
                                                        },
                                                        {
                                                          id: "avinash-seetaram",
                                                          name: "Avinash Seetaram",
                                                          born: "1986",
                                                          subtitle: "Second son",
                                                          wife: { name: "Nandhi", hometown: "Mumbai" },
                                                          married: "2018",
                                                          note: "Avinash Seetaram married Nandhi from Mumbai in 2018.",
                                                          children: [
                                                            { id: "avyaan-joshi", name: "Avyaan Joshi", born: "2020", subtitle: "Son of Avinash Seetaram", note: "Avyaan Joshi is the son of Avinash Seetaram and grandson of Seetaram." },
                                                          ],
                                                        },
                                                      ],
                                                    },
                                                    {
                                                      id: "pushpa-govind-rao",
                                                      name: "Pushpa",
                                                      born: "1953",
                                                      subtitle: "Eldest daughter",
                                                      husband: { name: "Ramesh Rao", hometown: "Shimoga" },
                                                      married: "around 1975",
                                                      note: "Pushpa was Govind Rao's second child, born after Seetaram and before Umashankar. She married Ramesh Rao from Shimoga around 1975.",
                                                    },
                                                    {
                                                      id: "umashankar",
                                                      name: "Umashankar",
                                                      born: "1955",
                                                      died: "July 2006",
                                                      subtitle: "Second son; father of Subramanya",
                                                      wife: { name: "Manjula", hometown: "Chikamagalur" },
                                                      married: "1986",
                                                      note: "Umashankar, son of Govind Rao, married Manjula from Chikamagalur in 1986. He passed away in July 2006. His son Subramanya is the author of this documentary.",
                                                      tags: ["Your branch", "Mysore"],
                                                      children: [
                                                        {
                                                          id: "subramanya",
                                                          name: "Subramanya",
                                                          born: "1987",
                                                          subtitle: "Son of Umashankar; author",
                                                          wife: { name: "Anuradha Srinivasan", hometown: "Mysore" },
                                                          married: "2013",
                                                          note: "Subramanya married Anuradha Srinivasan from Mysore in 2013. He is the author and compiler of this family tree documentary.",
                                                          tags: ["Living archive", "Author"],
                                                          children: [
                                                            { id: "pradyumna", name: "Pradyumna", born: "2015", subtitle: "Child of Subramanya", note: "Pradyumna is the elder of Subramanya's two children and a grandchild of Umashankar." },
                                                            { id: "manogna", name: "Manogna", born: "2020", subtitle: "Child of Subramanya", note: "Manogna is the younger of Subramanya's two children and a grandchild of Umashankar." },
                                                          ],
                                                        },
                                                      ],
                                                    },
                                                    {
                                                      id: "nagaraja-govind-rao",
                                                      name: "Nagaraj",
                                                      born: "1957",
                                                      subtitle: "Third son",
                                                      wife: { name: "Sumitra", hometown: "Teerthahalli" },
                                                      married: "around 1995",
                                                      note: "Nagaraj, Govind Rao's fourth child, married Sumitra from Teerthahalli around 1995. He is the father of Ritesh Joshi.",
                                                      children: [
                                                        {
                                                          id: "ritesh-joshi",
                                                          name: "Ritesh Joshi",
                                                          born: "1996",
                                                          subtitle: "Son of Nagaraj",
                                                          wife: { name: "Haripallavi", hometown: "Penukonda, Andhra Pradesh" },
                                                          married: "2026",
                                                          note: "Ritesh Joshi married Haripallavi from Penukonda, Andhra Pradesh, in 2026.",
                                                        },
                                                      ],
                                                    },
                                                    {
                                                      id: "jayanti-govind-rao",
                                                      name: "Jayanti",
                                                      born: "1960",
                                                      subtitle: "Second daughter",
                                                      husband: { name: "Ananth Banavara", hometown: "Chikamagalur" },
                                                      married: "2008",
                                                      note: "Jayanti was Govind Rao's fifth child, born after Nagaraj and before Shashidhar. She married Ananth Banavara from Chikamagalur in 2008.",
                                                    },
                                                    {
                                                      id: "shashidhar-govind-rao",
                                                      name: "Shashidhar",
                                                      born: "1964",
                                                      died: "2003",
                                                      subtitle: "Youngest son",
                                                      note: "Shashidhar passed away in 2003 and is remembered as a bachelor.",
                                                      tags: ["Passed 2003"],
                                                    },
                                                    {
                                                      id: "sumati-govind-rao",
                                                      name: "Sumati",
                                                      born: "1968",
                                                      subtitle: "Youngest daughter",
                                                      husband: { name: "Muralidhar S", hometown: "Arasikere" },
                                                      married: "1996",
                                                      note: "Sumati was the youngest of Govind Rao's seven children, born after Shashidhar. She married Muralidhar S from Arasikere in 1996.",
                                                    },
                                                  ],
                                                },
                                              ],
                                            },
                                            {
                                              id: "sundar",
                                              name: "Sundar",
                                              subtitle: "Second marriage",
                                              note: "Sundar had two sons, Harish and Suresh.",
                                              children: [
                                                {
                                                  id: "harish",
                                                  name: "Harish",
                                                  subtitle: "Radio engineer",
                                                  note: "Shrikrishna Joshi remembers Harish as a well-known radio engineer in Koppa, Chikkamagaluru district.",
                                                  children: [{ id: "ganesh-harish", name: "Ganesh" }],
                                                },
                                                { id: "suresh", name: "Suresh", subtitle: "Indian Army", note: "Suresh, son of Sundar, served in the Indian Army." },
                                              ],
                                            },
                                            {
                                              id: "yamuna-bai",
                                              name: "Yamuna Bai",
                                              subtitle: "Second marriage",
                                              note: "Shrikrishna Joshi remembers Yamuna Bai as one of his father Dattatraya's two elder sisters.",
                                            },
                                            {
                                              id: "shakuntala",
                                              name: "Shakuntala",
                                              subtitle: "Second marriage",
                                              note: "Shrikrishna Joshi remembers Shakuntala as one of his father Dattatraya's two elder sisters.",
                                            },
                                            {
                                              id: "dattatraya-sitaram",
                                              name: "Dattatraya",
                                              subtitle: "Son of Sitaram's second marriage",
                                              wife: { name: "Savitri Bai", hometown: "Sirsi" },
                                              note: "Dattatraya spent most of his life in Harihar and worked for Mysore Kirloskar. His wife Savitri Bai was known before marriage as Sarala, of the Dev family of Sirsi. The handwritten chart marks his name with '-1984'.",
                                              tags: ["Harihar", "Mysore Kirloskar"],
                                              children: [
                                                {
                                                  id: "shrikrishna",
                                                  name: "Shrikrishna Joshi",
                                                  wife: { name: "Meena", hometown: "Miraj" },
                                                  subtitle: "Son of Dattatraya",
                                                  note: "Shrikrishna Joshi, son of Dattatraya and Savitri Bai, preserved the handwritten family tree and shared these memories. His wife Meena is from the Bondre family of Miraj. Their sons are Anup and Amol.",
                                                  tags: ["Family historian", "Oral history"],
                                                  children: [
                                                    {
                                                      id: "anup",
                                                      name: "Anup",
                                                      wife: { name: "Meenal Kulkarni", hometown: "Nagpur" },
                                                      note: "Anup married Meenal Kulkarni from Nagpur. They have a daughter, Janhvi, and a son, Rishabh. The family lives in New Jersey.",
                                                      children: [
                                                        { id: "janhvi", name: "Janhvi", subtitle: "Daughter of Anup", note: "Janhvi is the daughter of Anup and Meenal Kulkarni and the sister of Rishabh." },
                                                        { id: "rishabh", name: "Rishabh", subtitle: "Son of Anup", note: "Rishabh is the son of Anup and Meenal Kulkarni and the brother of Janhvi." },
                                                      ],
                                                    },
                                                    {
                                                      id: "amol",
                                                      name: "Amol",
                                                      wife: { name: "Pratima Dongre", hometown: "Siddapur" },
                                                      note: "Amol, son of Shrikrishna and Meena, married Pratima Dongre from Siddapur.",
                                                    },
                                                  ],
                                                },
                                                {
                                                  id: "kunda",
                                                  name: "Kunda",
                                                  subtitle: "Daughter of Dattatraya",
                                                  note: "Kunda is Shrikrishna Joshi's sister.",
                                                },
                                              ],
                                            },
                                          ],
                                        },
                                      ],
                                    },
                                  ],
                                },
                                {
                                  id: "govind-branch",
                                  name: "Govind Bhat",
                                  children: [
                                    { id: "vaman", name: "Vaman", children: [{ id: "govind-vaman", name: "Govind" }, { id: "ganesh-vaman", name: "Ganesh" }, { id: "venkaji", name: "Venkaji" }] },
                                    {
                                      id: "ramchandra-govind",
                                      name: "Ramchandra",
                                      children: [
                                        { id: "shridhar", name: "Shridhar", children: [{ id: "muralidhar", name: "Muralidhar" }, { id: "gangadhar", name: "Gangadhar" }, { id: "sudharam", name: "Sudharam" }] },
                                        { id: "gopal-line", name: "Gopal line", children: [{ id: "damodar", name: "Damodar", children: [{ id: "vijayanand", name: "Vijayanand" }] }, { id: "narsim", name: "Narsim" }, { id: "dinakar", name: "Dinakar" }, { id: "prabhakar-gopal", name: "Prabhakar" }, { id: "gajanana", name: "Gajanana" }] },
                                      ],
                                    },
                                  ],
                                },
                                {
                                  id: "shivaram-branch",
                                  name: "Shivaram Bhat",
                                  children: [
                                    { id: "krishnaji", name: "Krishnaji", children: [{ id: "krishna-star1", name: "Krishna" }, { id: "madhukar-star1", name: "Madhukar" }, { id: "vasant", name: "Vasant Joshi", subtitle: "*1 continuation", children: [{ id: "ramachandra-vasant", name: "Ramachandra" }, { id: "dutta-joshi", name: "Dutta Joshi", subtitle: "Son of Vasant Joshi", note: "Dutta Joshi recalled that his mother believed the family kuladevata could be Yoga Narasimha temple in Nittur, Maharashtra. He personally continued with Mulvir Shiva temple and Bhagavati temple in Mulvir as kuladevata practice.", tags: ["Kuladevata investigation", "Nittur", "Mulvir"] }] }, { id: "jagannath", name: "Jagannath" }] },
                                    {
                                      id: "vishnu",
                                      name: "Vishnu",
                                      children: [
                                        { id: "ramachandra-vishnu", name: "Ramachandra" },
                                        { id: "kashinath-vishnu", name: "Kashinath" },
                                        { id: "shivaram-vishnu", name: "Shivaram" },
                                        { id: "vinayak", name: "Vinayak", subtitle: "*2 continuation", children: [{ id: "vishnu-star2", name: "Vishnu" }, { id: "purushottam-star2", name: "Purushottam", children: [{ id: "avinash-purushottam", name: "Avinash" }, { id: "jayant", name: "Jayant" }] }, { id: "prabhakar-star2", name: "Prabhakar" }, { id: "kashinath-star2", name: "Kashinath" }, { id: "lakshman", name: "Lakshman" }, { id: "manohar", name: "Manohar", children: [{ id: "deepak", name: "Deepak" }, { id: "dilip", name: "Dilip" }] }, { id: "bhalachandra", name: "Bhalachandra", children: [{ id: "sadanand", name: "Sadanand" }] }, { id: "avinash-star2", name: "Avinash" }] },
                                      ],
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

const nodeWidth = 164;
const nodeHeight = 74;
const coupleHeight = 180;
const siblingGap = 34;
const levelGap = coupleHeight + 36;
const graphPadding = 52;
let selectedId = familyTree.id;
let zoom = 0.55;
let query = "";

function spouseOf(person) {
  return person.wife ?? person.husband;
}

function flattenTree(person, path = []) {
  const nextPath = [...path, person.name];
  return [
    { ...person, tags: person.tags || [], path: nextPath },
    ...(person.children || []).flatMap((child) => flattenTree(child, nextPath)),
  ];
}

function layoutTree(person, depth = 0) {
  const children = (person.children || []).map((child) => layoutTree(child, depth + 1));
  const subtreeWidth = children.length
    ? children.reduce((sum, child) => sum + child.subtreeWidth, 0) + siblingGap * (children.length - 1)
    : nodeWidth;
  let cursor = 0;
  const positionedChildren = children.map((child) => {
    const shifted = shiftTree(child, cursor);
    cursor += child.subtreeWidth + siblingGap;
    return shifted;
  });
  const height = spouseOf(person) ? coupleHeight : nodeHeight;
  return { ...person, children: positionedChildren, subtreeWidth, height, x: subtreeWidth / 2, y: depth * levelGap };
}

function shiftTree(person, offsetX) {
  return { ...person, x: person.x + offsetX, children: (person.children || []).map((child) => shiftTree(child, offsetX)) };
}

function getLayoutNodes(person) {
  return [person, ...(person.children || []).flatMap(getLayoutNodes)];
}

function getBranchGroups(person) {
  return [...((person.children || []).length ? [person] : []), ...(person.children || []).flatMap(getBranchGroups)];
}

function getMaxDepth(person) {
  return Math.max(0, ...(person.children || []).map((child) => 1 + getMaxDepth(child)));
}

const people = flattenTree(familyTree);
const nameCount = people.filter((person) => !person.placeholder).length + people.filter(spouseOf).length;

function selectedPerson() {
  return people.find((person) => person.id === selectedId) || people[0];
}

function matchingIds() {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return new Set();
  return new Set(
    people
      .filter((person) => {
        const spouse = spouseOf(person);
        return [person.name, spouse?.name, spouse?.maidenName, spouse?.hometown, person.subtitle, person.note, ...person.tags, person.path.join(" ")]
          .join(" ").toLowerCase().includes(normalized);
      })
      .map((person) => person.id),
  );
}

function renderDetails() {
  const person = selectedPerson();
  const spouse = spouseOf(person);
  document.getElementById("selected-name").textContent = spouse ? `${person.name} & ${spouse.name}` : person.name;
  document.getElementById("selected-subtitle").textContent = person.subtitle || "";
  const dates = document.getElementById("selected-dates");
  dates.replaceChildren();
  for (const member of [person, spouse]) {
    if (!member || (!member.born && !member.died)) continue;
    const row = document.createElement("p");
    const name = document.createElement("strong");
    name.textContent = member.name;
    row.append(name, document.createElement("br"), dateLabels(member).join(" | "));
    dates.appendChild(row);
  }
  document.getElementById("selected-note").textContent = person.note || "This name appears in the handwritten chart. More oral history can be added here as it is recovered.";
  document.getElementById("selected-path").textContent = person.path.join(" -> ");
  const tags = document.getElementById("selected-tags");
  tags.innerHTML = "";
  person.tags.forEach((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    tags.appendChild(span);
  });
}

// Both partners can have born/died dates; married is shared by the couple.
function dateLabels(person) {
  return [person.born && `DOB: ${person.born}`, person.died && `Died: ${person.died}`].filter(Boolean);
}

function lifeDates(person) {
  return dateLabels(person).map((date) => `<small class="life-dates">${escapeHtml(date)}</small>`).join("");
}

function cardContent(person) {
  const lines = [`<span>${escapeHtml(person.name)}</span>`, lifeDates(person)];
  if (person.subtitle) lines.push(`<small>${escapeHtml(person.subtitle)}</small>`);
  const spouse = spouseOf(person);
  if (spouse) {
    const label = spouse.label || (person.husband ? "Husband" : "Wife");
    lines.push(`<span class="spouse-name">${escapeHtml(label)}: ${escapeHtml(spouse.name)}</span>`);
    lines.push(lifeDates(spouse));
    if (spouse.maidenName) lines.push(`<small>Maiden name: ${escapeHtml(spouse.maidenName)}</small>`);
    if (spouse.hometown) lines.push(`<small class="spouse-hometown">From ${escapeHtml(spouse.hometown)}</small>`);
    if (person.married) lines.push(`<small>Married: ${escapeHtml(person.married)}</small>`);
  }
  return lines.join("");
}

function renderGraph() {
  const container = document.getElementById("tree-scroll");
  const raw = layoutTree(familyTree);
  const layout = shiftTree(raw, graphPadding);
  const nodes = getLayoutNodes(layout);
  const groups = getBranchGroups(layout);
  const width = raw.subtreeWidth + graphPadding * 2;
  const height = (getMaxDepth(familyTree) + 1) * levelGap + graphPadding * 2;
  const matches = matchingIds();
  const scaledWidth = Math.round(width * zoom);
  const scaledHeight = Math.round(height * zoom);

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "family-graph");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Connected Joshi Kovadkar family tree");
  svg.setAttribute("width", scaledWidth);
  svg.setAttribute("height", scaledHeight);
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

  const rootGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
  rootGroup.setAttribute("transform", `translate(0 ${graphPadding})`);
  svg.appendChild(rootGroup);

  groups.forEach((parent) => {
    const children = parent.children || [];
    const startX = parent.x;
    const startY = parent.y + parent.height;
    const childTopY = children[0] ? children[0].y : startY;
    const branchY = startY + (childTopY - startY) * 0.48;
    const minChildX = Math.min(...children.map((child) => child.x));
    const maxChildX = Math.max(...children.map((child) => child.x));

    addPath(rootGroup, children.length === 1 ? `M ${startX} ${startY} V ${childTopY}` : `M ${startX} ${startY} V ${branchY}`, "tree-link parent-stem");
    if (children.length > 1) {
      addPath(rootGroup, `M ${minChildX} ${branchY} H ${maxChildX}`, "tree-link sibling-bar");
      children.forEach((child) => addPath(rootGroup, `M ${child.x} ${branchY} V ${child.y}`, "tree-link child-stem"));
    }
  });

  nodes.forEach((person) => {
    const foreignObject = document.createElementNS("http://www.w3.org/2000/svg", "foreignObject");
    foreignObject.setAttribute("height", person.height);
    foreignObject.setAttribute("width", nodeWidth);
    foreignObject.setAttribute("x", person.x - nodeWidth / 2);
    foreignObject.setAttribute("y", person.y);

    const button = document.createElement("button");
    button.type = "button";
    button.className = `graph-card ${person.id === selectedId ? "selected" : ""} ${matches.has(person.id) ? "match" : ""}`;
    button.innerHTML = cardContent(person);
    button.addEventListener("click", () => {
      selectedId = person.id;
      renderDetails();
      renderGraph();
    });
    foreignObject.appendChild(button);
    rootGroup.appendChild(foreignObject);
  });

  container.innerHTML = "";
  container.appendChild(svg);
  document.getElementById("tree-counter").textContent = query ? `${matches.size} matches` : `${nameCount} names mapped`;
}

function addPath(parent, d, className) {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("class", className);
  path.setAttribute("d", d);
  parent.appendChild(path);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
}

function setZoom(nextZoom) {
  zoom = Math.min(1.25, Math.max(0.25, Number(nextZoom.toFixed(2))));
  document.getElementById("zoom-slider").value = zoom;
  document.getElementById("zoom-label").textContent = `${Math.round(zoom * 100)}%`;
  renderGraph();
}

document.getElementById("tree-search").addEventListener("input", (event) => {
  query = event.target.value;
  renderGraph();
});
document.getElementById("zoom-out").addEventListener("click", () => setZoom(zoom - 0.1));
document.getElementById("zoom-in").addEventListener("click", () => setZoom(zoom + 0.1));
document.getElementById("zoom-fit").addEventListener("click", () => setZoom(0.3));
document.getElementById("zoom-reset").addEventListener("click", () => setZoom(0.55));
document.getElementById("zoom-slider").addEventListener("input", (event) => setZoom(Number(event.target.value)));

renderDetails();
renderGraph();
