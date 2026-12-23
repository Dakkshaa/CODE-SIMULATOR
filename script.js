const PROGRAMS = [
  {
    id: 7,
    title: "Creating a Python program to read a text file line by line and display each word separated by '#'",
    code: `f=open("Story.txt",'r')
Contents=f.readlines()
for line in Contents:
    words=line.split()
    for i in words:
        print(i+'#',end=' ')
    print("")

f.close()`,
    group: "File Handling"
  },
  {
    id: 8,
    title: "Creating a Python program to read a text file and display the number of vowels/consonants/lower case/upper case characters",
    code: `f=open("Story.txt",'r')
Contents=f.read()
Vowels=0
Consonants=0
Lower_case=0
Upper_case=0

for ch in Contents:
    if ch in 'aeiouAEIOU':
        Vowels=Vowels+1
    if ch in 'bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ':
        Consonants=Consonants+1
    if ch.islower():
        Lower_case=Lower_case+1
    if ch.isupper():
        Upper_case=Upper_case+1

f.close()
print("The total numbers of vowels in the file:",Vowels)
print("The total numbers of consonants in the file:",Consonants)
print("The total numbers of uppercase in the file:",Upper_case)
print("The total numbers of lowercase in the file:",Lower_case)`,
    group: "File Handling"
  },
  {
    id: 9,
    title: "Creating Python program to display short words from a text file",
    code: `def Disp():
    F=open("Poem.txt")
    S=F.read()
    W=S.split()
    print("The following words are less than 5 characters")
    for i in W:
        if len(i)<5:
            print(i,end=' ')
    F.close()

Disp()`,
    group: "File Handling"
  },
  {
    id: 10,
    title: "Creating a Python program to copy particular lines of a text file into another text file",
    code: `F1=open("Story.txt",'r')
F2=open("New.txt",'w')
S=F1.readlines()
for i in S:
    if i[0]=='A' or i[0]=='a':
        F2.write(i)
print("Written Successfully")
F1.close()
F2.close()`,
    group: "File Handling"
  },
  {
    id: 11,
    title: "Creating a Python program to create and search records in binary file",
    code: `import pickle
def Create():
    F=open("Students.dat",'ab')
    opt='y'
    while opt=='y':
        Roll_No=int(input('Enter roll number:'))
        Name=input("Enter Name:")
        L=[Roll_No,Name]
        pickle.dump(L,F)
        opt=input("Do you want to add another student detail(y/n):")
    F.close()

def Search():
    F=open("Students.dat",'rb')
    no=int(input("Enter Roll.No of student to search:"))
    found=0
    try:
        while True:
            S=pickle.load(F)
            if S[0]==no:
                print("The searched Roll.No is found and Details are:",S)
                found=1
                break
    except:
        F.close()

    if found==0:
        print("The Searched Roll.No is not found")

#Main Program
Create()
Search()`,
    group: "File Handling"
  },
  {
    id: 12,
    title: "Creating a Python program to create and update/modify records in binary file",
    code: `import pickle
def Create():
    F=open("Marks.dat",'ab')
    opt='y'
    while opt=='y':
        Roll_No=int(input('Enter roll number:'))
        Name=input("Enter Name:")
        Mark=int(input("Enter Marks:"))
        L=[Roll_No,Name,Mark]
        pickle.dump(L,F)
        opt=input("Do you want to add another student detail(y/n):")
    F.close()

def Update():
    F=open("Marks.dat",'rb+')
    no=int(input("Enter Student Roll.No to modify marks:"))
    found=0
    try:
        while True:
            Pos=F.tell()
            S=pickle.load(F)
            if S[0]==no:
                print("The searched Roll.No is found and Details are:",S)
                S[2]=int(input("Enter New Mark to be update:"))
                F.seek(Pos)
                pickle.dump(S,F)
                found=1
                F.seek(Pos)
                print("Mark updated Successfully and Details are:",S)
                break
    except:
        F.close()

    if found==0:
        print("The Searched Roll.No is not found")

#Main Program
Create()
Update()`,
    group: "File Handling"
  },
  {
    id: 13,
    title: "Creating a Python program to create and search employee's record in CSV file",
    code: `import csv
def Create():
    F=open("Emp.csv",'a',newline='')
    W=csv.writer(F)
    opt='y'
    while opt=='y':
        No=int(input("Enter Employee Number:"))
        Name=input("Enter Employee Name:")
        Sal=float(input("Enter Employee Salary:"))
        L=[No,Name,Sal]
        W.writerow(L)
        opt=input("Do you want to continue(y/n)?:")
    F.close()

def Search():
    F=open("Emp.csv",'r',newline='\\n')
    no=int(input("Enter Employee number to search"))
    found=0
    row=csv.reader(F)
    for data in row:
        if data[0]==str(no):
            print("\\nEmployee Details are:")
            print("====================")
            print("Name:",data[1])
            print("Salary:",data[2])
            print("====================")
            found=1
            break

    if found==0:
        print("The searched Employee number is not found")
    F.close()

#Main Program
Create()
Search()`,
    group: "File Handling"
  },
  {
    id: 14,
    title: "Creating a Python program to implement stack operations (List)",
    code: `Stack=[]

def Push():
    Doc_ID=int(input("Enter the Doctor ID:"))
    Doc_Name=input("Enter the Name of the Doctor:")
    Mob=int(input("Enter the Mobile Number of the Doctor:"))
    Special=input("Enter the Specialization:")
    if Special=='ENT':
        Stack.append([Doc_ID,Doc_Name])

def Pop():
    if Stack==[]:
        print("Stack is empty")
    else:
        print("The deleted doctor detail is:",Stack.pop())

def Peek():
    if Stack==[]:
        print("Stack is empty")
    else:
        top=len(Stack)-1
        print("The top of the stack is:",Stack[top])

def Disp():
    if Stack==[]:
        print("Stack is empty")
    else:
        top=len(Stack)-1
        for i in range(top,-1,-1):
            print(Stack[i])

ch='y'
print("Performing Stack Operations Using List\\n")
while ch=='y' or ch=='Y':
    print()
    print("1.PUSH")
    print("2.POP")
    print("3.PEEK")
    print("4.Disp")
    opt=int(input("Enter your choice:"))
    if opt==1:
        Push()
    elif opt==2:
        Pop()
    elif opt==3:
        Peek()
    elif opt==4:
        Disp()
    else:
        print("Invalid Choice, Try Again!!!")
    ch=input("\\nDo you want to Perform another operation(y/n):")`,
    group: "Stack Operations"
  },
  {
    id: 15,
    title: "Creating a Python program to implement stack operations (Dictionary)",
    code: `def Push(Stk,D):
    for i in D:
        if D[i]>70:
            Stk.append(i)

def Pop(Stk):
    if Stk==[]:
        return "Stack is Empty"
    else:
        print("The deleted element is:",end=' ')
        return Stk.pop()

def Disp():
    if Stk==[]:
        print("Stack is empty")
    else:
        top=len(Stk)-1
        for i in range(top,-1,-1):
            print(Stk[i])

ch='y'
D={}
Stk=[]
print("Performing Stack Operations Using Dictionary\\n")
while ch=='y' or ch=='Y':
    print()
    print("1.PUSH")
    print("2.POP")
    print("3.Disp")
    opt=int(input("Enter your choice:"))
    if opt==1:
        D['Arun']=int(input("Enter the Mark of Arun:"))
        D['Anu']=int(input("Enter the Mark of Anu:"))
        D['Vishal']=int(input("Enter the Mark of Vishal:"))
        D['Priya']=int(input("Enter the Mark of Priya:"))
        D['Mano']=int(input("Enter the Mark of Mano:"))
        Push(Stk,D)
    elif opt==2:
        r=Pop(Stk)
        print(r)
    elif opt==3:
        Disp()
    ch=input("Do you want to perform another operation(y/n):")`,
    group: "Stack Operations"
  }
];

const $ = id => document.getElementById(id);

let currentProgram = null;
let practiceTarget = 2;
let testTarget = 1;
let practiceDone = 0;
let testDone = 0;
let mode = "practice";
let totalTyped = 0;
let totalCorrect = 0;
let currentValue = "";
let previousValue = "";

const input = $("code-input");
const ref = $("code-reference");
const feedback = $("test-feedback");
const wrap = document.querySelector(".editor-wrap");

function showPage(page) {
  document.querySelectorAll(".page").forEach(p =>
    p.classList.toggle("active-page", p.id === page)
  );

  document.querySelectorAll(".nav-link").forEach(b =>
    b.classList.toggle("active", b.dataset.page === page)
  );

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-page]").forEach(b => {
  b.addEventListener("click", () => showPage(b.dataset.page));
});

function renderPrograms() {
  const list = $("program-list");

  list.innerHTML = PROGRAMS.map(p => `
    <article class="program-card">
      <div>
        <span class="number">
          PRACTICAL ${String(p.id).padStart(2, "0")} · ${p.group.toUpperCase()}
        </span>
        <h3>${p.title}</h3>
      </div>
      <button data-open="${p.id}">OPEN →</button>
    </article>
  `).join("");

  list.querySelectorAll("[data-open]").forEach(b => {
    b.addEventListener("click", () =>
      openProgram(Number(b.dataset.open))
    );
  });
}

function askRepetitions() {
  const p = prompt("How many practice repetitions?", "2");
  if (p === null) return null;

  const t = prompt("How many test repetitions?", "1");
  if (t === null) return null;

  return {
    practice: Math.max(1, Math.min(20, parseInt(p, 10) || 2)),
    test: Math.max(1, Math.min(20, parseInt(t, 10) || 1))
  };
}

function openProgram(id) {
  const selected = PROGRAMS.find(p => p.id === id);
  if (!selected) return;

  const repetitions = askRepetitions();
  if (!repetitions) return;

  currentProgram = selected;

  practiceTarget = repetitions.practice;
  testTarget = repetitions.test;
  practiceDone = 0;
  testDone = 0;
  totalTyped = 0;
  totalCorrect = 0;
  mode = "practice";

  $("sim-title").textContent = currentProgram.title;
  $("sim-number").textContent =
    `PRACTICAL ${String(id).padStart(2, "0")} / ${currentProgram.group.toUpperCase()}`;

  $("editor-file").textContent = `practical-${id}.py`;
  $("result-panel").classList.add("hidden");

  showPage("simulator");
  startRound();
}

function startRound() {
  currentValue = "";
  previousValue = "";

  input.value = "";
  input.disabled = false;
  input.scrollTop = 0;
  input.scrollLeft = 0;

  wrap.scrollTop = 0;
  wrap.scrollLeft = 0;

  wrap.classList.toggle("test-mode", mode === "test");

  $("mode-pill").textContent =
    mode === "practice" ? "PRACTICE MODE" : "MEMORY TEST";

  $("sim-hint").textContent =
    mode === "practice"
      ? "Type over the faded reference. Correct characters turn white; incorrect characters turn red."
      : "Reference hidden. Reproduce the program from memory.";

  $("result-panel").classList.add("hidden");

  updateProgress();
  renderTyping();

  input.focus();
}

function updateProgress() {
  const done = mode === "practice" ? practiceDone : testDone;
  const goal = mode === "practice" ? practiceTarget : testTarget;

  $("rep-label").textContent =
    `${mode === "practice" ? "PRACTICE" : "TEST"} ${Math.min(done + 1, goal)} / ${goal}`;

  $("progress-fill").style.width =
    `${Math.min(100, done / goal * 100)}%`;
}

function escapeHTML(s) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function visibleCharacter(ch) {
  if (ch === "\n") return "\n";
  if (ch === "\t") return "    ";
  return escapeHTML(ch);
}

function renderTyping() {
  if (!currentProgram) return;

  const target = currentProgram.code;
  let html = "";

  if (mode === "practice") {
    for (let i = 0; i < target.length; i++) {
      const expected = target[i];
      const typed = currentValue[i];

      let cls = "";

      if (typed !== undefined) {
        cls = typed === expected ? "correct" : "wrong";
      }

      html += `<span class="${cls}">${visibleCharacter(expected)}</span>`;
    }

    // Display extra characters typed beyond the reference.
    if (currentValue.length > target.length) {
      const extra = currentValue.slice(target.length);

      for (const ch of extra) {
        html += `<span class="wrong">${visibleCharacter(ch)}</span>`;
      }
    }

    ref.innerHTML = html;
  } else {
    for (let i = 0; i < currentValue.length; i++) {
      const ch = currentValue[i];
      const expected = target[i];

      const cls = ch === expected ? "correct" : "wrong";

      html += `<span class="${cls}">${visibleCharacter(ch)}</span>`;
    }

    feedback.innerHTML = html;
  }

  // Keep the typing layer tall enough to cover the reference.
  const referenceHeight = ref.scrollHeight;
  const minimumHeight = 312;

  input.style.height =
    Math.max(referenceHeight, minimumHeight) + "px";
}

function countInsertedCharacters(oldValue, newValue) {
  let start = 0;

  while (
    start < oldValue.length &&
    start < newValue.length &&
    oldValue[start] === newValue[start]
  ) {
    start++;
  }

  let oldEnd = oldValue.length;
  let newEnd = newValue.length;

  while (
    oldEnd > start &&
    newEnd > start &&
    oldValue[oldEnd - 1] === newValue[newEnd - 1]
  ) {
    oldEnd--;
    newEnd--;
  }

  const inserted = newValue.slice(start, newEnd);
  const target = currentProgram.code;

  for (let i = 0; i < inserted.length; i++) {
    totalTyped++;

    if (inserted[i] === target[start + i]) {
      totalCorrect++;
    }
  }
}

input.addEventListener("input", () => {
  if (!currentProgram) return;

  const newValue = input.value;

  countInsertedCharacters(previousValue, newValue);

  previousValue = newValue;
  currentValue = newValue;

  renderTyping();
});

input.addEventListener("keydown", e => {
  if (e.key === "Tab") {
    e.preventDefault();

    const start = input.selectionStart;
    const end = input.selectionEnd;

    input.setRangeText("    ", start, end, "end");

    input.dispatchEvent(new Event("input", { bubbles: true }));
  }
});

$("reset-btn").addEventListener("click", startRound);

$("next-btn").addEventListener("click", () => {
  if (!currentProgram) return;

  if (currentValue !== currentProgram.code) {
    $("sim-hint").textContent =
      "Not an exact match yet. Check red characters, spaces and line breaks, then try again.";

    input.focus();
    return;
  }

  if (mode === "practice") {
    practiceDone++;

    if (practiceDone >= practiceTarget) {
      mode = "test";
      testDone = 0;
    }
  } else {
    testDone++;

    if (testDone >= testTarget) {
      finishSimulation();
      return;
    }
  }

  startRound();
});

function openCustomPractice() {
  const code = $("custom-code").value.replace(/\r\n/g, "\n");

  if (!code.trim()) {
    $("custom-code").focus();
    $("custom-note").textContent =
      "Paste or type your code before starting practice.";

    $("custom-note").style.color = "var(--red)";
    return;
  }

  const repetitions = askRepetitions();
  if (!repetitions) return;

  $("custom-note").textContent =
    "Your code stays in this browser and is not uploaded anywhere.";

  $("custom-note").style.color = "var(--muted)";

  const title =
    $("custom-title").value.trim() || "My Custom Program";

  currentProgram = {
    id: "CUSTOM",
    title,
    code,
    group: "CUSTOM CODE"
  };

  practiceTarget = repetitions.practice;
  testTarget = repetitions.test;

  practiceDone = 0;
  testDone = 0;
  totalTyped = 0;
  totalCorrect = 0;
  mode = "practice";

  $("sim-title").textContent = title;
  $("sim-number").textContent = "CUSTOM CODE / YOUR PRACTICE";
  $("editor-file").textContent = "my-program.py";

  $("result-panel").classList.add("hidden");

  showPage("simulator");
  startRound();
}

$("start-custom").addEventListener("click", openCustomPractice);

function finishSimulation() {
  input.disabled = true;

  const accuracy = totalTyped
    ? Math.round(totalCorrect / totalTyped * 100)
    : 100;

  $("progress-fill").style.width = "100%";

  $("result-panel").classList.remove("hidden");

  $("result-panel").innerHTML = `
    <h3>SIMULATION COMPLETE ✓</h3>
    <p>You completed ${practiceTarget} practice repetition(s) and ${testTarget} memory test repetition(s).</p>
    <p><strong>Character accuracy: ${accuracy}%</strong></p>
    <button class="primary-btn" id="again-btn">PRACTICE AGAIN ↗</button>
  `;

  $("sim-hint").textContent =
    "Great work. Your reference code is no longer needed for this completed run.";

  $("again-btn").addEventListener("click", () => {
    if (currentProgram.id === "CUSTOM") {
      openCustomPractice();
    } else {
      openProgram(currentProgram.id);
    }
  });
}

$("back-library").addEventListener("click", () => {
  showPage(
    currentProgram && currentProgram.id === "CUSTOM"
      ? "home"
      : "code"
  );
});

$("feedback-form").addEventListener("submit", e => {
  e.preventDefault();

  const entry = {
    rating: $("rating").value,
    note: $("feedback-note").value,
    date: new Date().toISOString()
  };

  let old = [];

  try {
    old = JSON.parse(
      localStorage.getItem("codeSimulatorFeedback") || "[]"
    );

    if (!Array.isArray(old)) old = [];
  } catch {
    old = [];
  }

  old.push(entry);

  localStorage.setItem(
    "codeSimulatorFeedback",
    JSON.stringify(old)
  );

  $("feedback-message").textContent =
    "Thank you! Your feedback has been saved on this device.";

  e.target.reset();
});

renderPrograms();
