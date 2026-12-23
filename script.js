const PROGRAMS = [{"id": 7, "title": "Creating a Python program to read a text file line by line and display each word separated by '#'", "code": "f=open(\"Story.txt\",'r')\nContents=f.readlines()\nfor line in Contents:\n    words=line.split()\n    for i in words:\n        print(i+'#',end=' ')\n    print(\"\")\n\nf.close()", "group": "File Handling"}, {"id": 8, "title": "Creating a Python program to read a text file and display the number of vowels/consonants/lower case/upper case characters", "code": "f=open(\"Story.txt\",'r')\nContents=f.read()\nVowels=0\nConsonants=0\nLower_case=0\nUpper_case=0\n\nfor ch in Contents:\n    if ch in 'aeiouAEIOU':\n        Vowels=Vowels+1\n    if ch in 'bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ':\n        Consonants=Consonants+1\n    if ch.islower():\n        Lower_case=Lower_case+1\n    if ch.isupper():\n        Upper_case=Upper_case+1\n\nf.close()\nprint(\"The total numbers of vowels in the file:\",Vowels)\nprint(\"The total numbers of consonants in the file:\",Consonants)\nprint(\"The total numbers of uppercase in the file:\",Upper_case)\nprint(\"The total numbers of lowercase in the file:\",Lower_case)", "group": "File Handling"}, {"id": 9, "title": "Creating Python program to display short words from a text file", "code": "def Disp():\n    F=open(\"Poem.txt\")\n    S=F.read()\n    W=S.split()\n    print(\"The following words are less than 5 characters\")\n    for i in W:\n        if len(i)<5:\n            print(i,end=' ')\n    F.close()\n\nDisp()", "group": "File Handling"}, {"id": 10, "title": "Creating a Python program to copy particular lines of a text file into another text file", "code": "F1=open(\"Story.txt\",'r')\nF2=open(\"New.txt\",'w')\nS=F1.readlines()\nfor i in S:\n    if i[0]=='A' or i[0]=='a':\n        F2.write(i)\nprint(\"Written Successfully\")\nF1.close()\nF2.close()", "group": "File Handling"}, {"id": 11, "title": "Creating a Python program to create and search records in binary file", "code": "import pickle\ndef Create():\n    F=open(\"Students.dat\",'ab')\n    opt='y'\n    while opt=='y':\n        Roll_No=int(input('Enter roll number:'))\n        Name=input(\"Enter Name:\")\n        L=[Roll_No,Name]\n        pickle.dump(L,F)\n        opt=input(\"Do you want to add another student detail(y/n):\")\n    F.close()\n\ndef Search():\n    F=open(\"Students.dat\",'rb')\n    no=int(input(\"Enter Roll.No of student to search:\"))\n    found=0\n    try:\n        while True:\n            S=pickle.load(F)\n            if S[0]==no:\n                print(\"The searched Roll.No is found and Details are:\",S)\n                found=1\n                break\n    except:\n        F.close()\n\n    if found==0:\n        print(\"The Searched Roll.No is not found\")\n\n#Main Program\nCreate()\nSearch()", "group": "File Handling"}, {"id": 12, "title": "Creating a Python program to create and update/modify records in binary file", "code": "import pickle\ndef Create():\n    F=open(\"Marks.dat\",'ab')\n    opt='y'\n    while opt=='y':\n        Roll_No=int(input('Enter roll number:'))\n        Name=input(\"Enter Name:\")\n        Mark=int(input(\"Enter Marks:\"))\n        L=[Roll_No,Name,Mark]\n        pickle.dump(L,F)\n        opt=input(\"Do you want to add another student detail(y/n):\")\n    F.close()\n\ndef Update():\n    F=open(\"Marks.dat\",'rb+')\n    no=int(input(\"Enter Student Roll.No to modify marks:\"))\n    found=0\n    try:\n        while True:\n            Pos=F.tell()\n            S=pickle.load(F)\n            if S[0]==no:\n                print(\"The searched Roll.No is found and Details are:\",S)\n                S[2]=int(input(\"Enter New Mark to be update:\"))\n                F.seek(Pos)\n                pickle.dump(S,F)\n                found=1\n                F.seek(Pos)\n                print(\"Mark updated Successfully and Details are:\",S)\n                break\n    except:\n        F.close()\n\n    if found==0:\n        print(\"The Searched Roll.No is not found\")\n\n#Main Program\nCreate()\nUpdate()", "group": "File Handling"}, {"id": 13, "title": "Creating a Python program to create and search employee's record in CSV file", "code": "import csv\ndef Create():\n    F=open(\"Emp.csv\",'a',newline='')\n    W=csv.writer(F)\n    opt='y'\n    while opt=='y':\n        No=int(input(\"Enter Employee Number:\"))\n        Name=input(\"Enter Employee Name:\")\n        Sal=float(input(\"Enter Employee Salary:\"))\n        L=[No,Name,Sal]\n        W.writerow(L)\n        opt=input(\"Do you want to continue(y/n)?:\")\n    F.close()\n\ndef Search():\n    F=open(\"Emp.csv\",'r',newline='\\n')\n    no=int(input(\"Enter Employee number to search\"))\n    found=0\n    row=csv.reader(F)\n    for data in row:\n        if data[0]==str(no):\n            print(\"\\nEmployee Details are:\")\n            print(\"====================\")\n            print(\"Name:\",data[1])\n            print(\"Salary:\",data[2])\n            print(\"====================\")\n            found=1\n            break\n\n    if found==0:\n        print(\"The searched Employee number is not found\")\n    F.close()\n\n#Main Program\nCreate()\nSearch()", "group": "File Handling"}, {"id": 14, "title": "Creating a Python program to implement stack operations (List)", "code": "Stack=[]\n\ndef Push():\n    Doc_ID=int(input(\"Enter the Doctor ID:\"))\n    Doc_Name=input(\"Enter the Name of the Doctor:\")\n    Mob=int(input(\"Enter the Mobile Number of the Doctor:\"))\n    Special=input(\"Enter the Specialization:\")\n    if Special=='ENT':\n        Stack.append([Doc_ID,Doc_Name])\n\ndef Pop():\n    if Stack==[]:\n        print(\"Stack is empty\")\n    else:\n        print(\"The deleted doctor detail is:\",Stack.pop())\n\ndef Peek():\n    if Stack==[]:\n        print(\"Stack is empty\")\n    else:\n        top=len(Stack)-1\n        print(\"The top of the stack is:\",Stack[top])\n\ndef Disp():\n    if Stack==[]:\n        print(\"Stack is empty\")\n    else:\n        top=len(Stack)-1\n        for i in range(top,-1,-1):\n            print(Stack[i])\n\nch='y'\nprint(\"Performing Stack Operations Using List\\n\")\nwhile ch=='y' or ch=='Y':\n    print()\n    print(\"1.PUSH\")\n    print(\"2.POP\")\n    print(\"3.PEEK\")\n    print(\"4.Disp\")\n    opt=int(input(\"Enter your choice:\"))\n    if opt==1:\n        Push()\n    elif opt==2:\n        Pop()\n    elif opt==3:\n        Peek()\n    elif opt==4:\n        Disp()\n    else:\n        print(\"Invalid Choice, Try Again!!!\")\n    ch=input(\"\\nDo you want to Perform another operation(y/n):\")", "group": "Stack Operations"}, {"id": 15, "title": "Creating a Python program to implement stack operations (Dictionary)", "code": "def Push(Stk,D):\n    for i in D:\n        if D[i]>70:\n            Stk.append(i)\n\ndef Pop(Stk):\n    if Stk==[]:\n        return \"Stack is Empty\"\n    else:\n        print(\"The deleted element is:\",end=' ')\n        return Stk.pop()\n\ndef Disp():\n    if Stk==[]:\n        print(\"Stack is empty\")\n    else:\n        top=len(Stk)-1\n        for i in range(top,-1,-1):\n            print(Stk[i])\n\nch='y'\nD={}\nStk=[]\nprint(\"Performing Stack Operations Using Dictionary\\n\")\nwhile ch=='y' or ch=='Y':\n    print()\n    print(\"1.PUSH\")\n    print(\"2.POP\")\n    print(\"3.Disp\")\n    opt=int(input(\"Enter your choice:\"))\n    if opt==1:\n        D['Arun']=int(input(\"Enter the Mark of Arun:\"))\n        D['Anu']=int(input(\"Enter the Mark of Anu:\"))\n        D['Vishal']=int(input(\"Enter the Mark of Vishal:\"))\n        D['Priya']=int(input(\"Enter the Mark of Priya:\"))\n        D['Mano']=int(input(\"Enter the Mark of Mano:\"))\n        Push(Stk,D)\n    elif opt==2:\n        r=Pop(Stk)\n        print(r)\n    elif opt==3:\n        Disp()\n    ch=input(\"Do you want to perform another operation(y/n):\")", "group": "Stack Operations"}];
const $ = (id) => document.getElementById(id);
let currentProgram = null;
let practiceTarget = 2, testTarget = 1, practiceDone = 0, testDone = 0;
let mode = "practice", totalTyped = 0, totalCorrect = 0, currentValue = "";
const input = $("code-input"), ref = $("code-reference"), feedback = $("test-feedback"), wrap = document.querySelector(".editor-wrap");

function showPage(page){
  document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active-page",p.id===page));
  document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
function renderPrograms(){
  const list=$("program-list");
  const visible=PROGRAMS;
  list.innerHTML=visible.map(p=>`<article class="program-card"><div><span class="number">PRACTICAL ${String(p.id).padStart(2,"0")} · ${p.group.toUpperCase()}</span><h3>${p.title}</h3></div><button data-open="${p.id}">OPEN →</button></article>`).join("");
  list.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>openProgram(Number(b.dataset.open))));
}
function openProgram(id){
  currentProgram=PROGRAMS.find(p=>p.id===id);
  const p=prompt("How many practice repetitions?", "2");
  if(p===null)return;
  const t=prompt("How many test repetitions?", "1");
  if(t===null)return;
  practiceTarget=Math.max(1,Math.min(20,parseInt(p,10)||2));
  testTarget=Math.max(1,Math.min(20,parseInt(t,10)||1));
  practiceDone=0;testDone=0;totalTyped=0;totalCorrect=0;mode="practice";
  $("sim-title").textContent=currentProgram.title;
  $("sim-number").textContent=`PRACTICAL ${String(id).padStart(2,"0")} / ${currentProgram.group.toUpperCase()}`;
  $("editor-file").textContent=`practical-${id}.py`;
  $("result-panel").classList.add("hidden");
  showPage("simulator");startRound();
}
function startRound(){
  currentValue="";input.value="";input.disabled=false;
  wrap.classList.toggle("test-mode",mode==="test");
  $("mode-pill").textContent=mode==="practice"?"PRACTICE MODE":"MEMORY TEST";
  $("sim-hint").textContent=mode==="practice"?"Type over the faded reference. Correct characters turn white; incorrect characters turn red.":"Reference hidden. Reproduce the program from memory.";
  updateProgress();renderTyping();input.focus();
}
function updateProgress(){
  const done=mode==="practice"?practiceDone:testDone;
  const goal=mode==="practice"?practiceTarget:testTarget;
  $("rep-label").textContent=`${mode==="practice"?"PRACTICE":"TEST"} ${Math.min(done+1,goal)} / ${goal}`;
  $("progress-fill").style.width=`${Math.min(100,done/goal*100)}%`;
}
function escapeHTML(s){return s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function renderTyping(){
  const target=currentProgram.code;
  let html="";
  for(let i=0;i<target.length;i++){
    const ch=target[i], typed=currentValue[i];
    let cls="";
    if(typed!==undefined) cls=typed===ch?"correct":"wrong";
    html+=`<span class="${cls}">${ch==="\n"?"\n":ch==="\t"?"    ":escapeHTML(ch)}</span>`;
  }
  if(mode==="practice")ref.innerHTML=html;
  else{
    let testHTML="";
    for(let i=0;i<currentValue.length;i++){
      const ch=currentValue[i], expected=target[i];
      testHTML+=`<span class="${ch===expected?"correct":"wrong"}">${ch==="\n"?"\n":ch==="\t"?"    ":escapeHTML(ch)}</span>`;
    }
    feedback.innerHTML=testHTML;
  }
  input.style.height=Math.max(ref.scrollHeight,wrap.clientHeight-48,312)+"px";
}
input.addEventListener("input",()=>{
  currentValue=input.value;
  const target=currentProgram.code;
  for(let i=0;i<currentValue.length;i++){totalTyped++;if(currentValue[i]===target[i])totalCorrect++;}
  renderTyping();
});
input.addEventListener("keydown",e=>{
  if(e.key==="Tab"){e.preventDefault();const s=input.selectionStart;input.setRangeText("    ",s,input.selectionEnd,"end");input.dispatchEvent(new Event("input"));}
});
$("reset-btn").addEventListener("click",()=>startRound());
$("next-btn").addEventListener("click",()=>{
  if(!currentProgram)return;
  if(currentValue!==currentProgram.code){
    $("sim-hint").textContent="Not an exact match yet. Check red characters, spaces and line breaks, then try again.";
    input.focus();return;
  }
  if(mode==="practice"){
    practiceDone++;
    if(practiceDone>=practiceTarget){mode="test";testDone=0;}
  }else{
    testDone++;
    if(testDone>=testTarget){finishSimulation();return;}
  }
  startRound();
});

function openCustomPractice(){
  const code=$("custom-code").value.replace(/\r\n/g,"\n");
  if(!code.trim()){ $("custom-code").focus(); $("custom-note").textContent="Paste or type your code before starting practice."; $("custom-note").style.color="var(--red)"; return; }
  $("custom-note").textContent="Your code stays in this browser and is not uploaded anywhere."; $("custom-note").style.color="var(--muted)";
  const title=$("custom-title").value.trim()||"My Custom Program";
  currentProgram={id:"CUSTOM",title,code,group:"CUSTOM CODE"};
  const p=prompt("How many practice repetitions?","1"); if(p===null)return;
  const t=prompt("How many test repetitions?","1"); if(t===null)return;
  practiceTarget=Math.max(1,Math.min(20,parseInt(p,10)||1)); testTarget=Math.max(1,Math.min(20,parseInt(t,10)||1));
  practiceDone=0;testDone=0;totalTyped=0;totalCorrect=0;mode="practice";
  $("sim-title").textContent=title; $("sim-number").textContent="CUSTOM CODE / YOUR PRACTICE"; $("editor-file").textContent="my-program.py";
  $("result-panel").classList.add("hidden"); showPage("simulator");startRound();
}
$("start-custom").addEventListener("click",openCustomPractice);

function finishSimulation(){
  input.disabled=true;
  const accuracy=totalTyped?Math.round(totalCorrect/totalTyped*100):100;
  $("progress-fill").style.width="100%";
  $("result-panel").classList.remove("hidden");
  $("result-panel").innerHTML=`<h3>SIMULATION COMPLETE ✓</h3><p>You completed ${practiceTarget} practice repetition(s) and ${testTarget} memory test repetition(s).</p><p><strong>Character accuracy: ${accuracy}%</strong></p><button class="primary-btn" id="again-btn">PRACTICE AGAIN ↗</button>`;
  $("sim-hint").textContent="Great work. Your reference code is no longer needed for this completed run.";
  $("again-btn").addEventListener("click",()=>{ if(currentProgram.id==="CUSTOM"){openCustomPractice();}else{openProgram(currentProgram.id);} });
}
$("back-library").addEventListener("click",()=>showPage(currentProgram&&currentProgram.id==="CUSTOM"?"home":"code"));
$("feedback-form").addEventListener("submit",e=>{
  e.preventDefault();
  const entry={rating:$("rating").value,note:$("feedback-note").value,date:new Date().toISOString()};
  const old=JSON.parse(localStorage.getItem("codeSimulatorFeedback")||"[]");old.push(entry);
  localStorage.setItem("codeSimulatorFeedback",JSON.stringify(old));
  $("feedback-message").textContent="Thank you! Your feedback has been saved on this device.";
  e.target.reset();
});
renderPrograms();