if(sessionStorage.getItem("studentPortalLoggedIn")!=="true"){window.location.replace("index.html");}
document.getElementById("welcomeUser").textContent="Hello, "+(sessionStorage.getItem("studentPortalName")||"User");
document.getElementById("logoutBtn").addEventListener("click",()=>{sessionStorage.clear();window.location.href="index.html";});

const STORAGE_KEY="studentPortalStudents";
let students;
try{students=JSON.parse(localStorage.getItem(STORAGE_KEY));}catch{students=null;}
if(!Array.isArray(students)){students=DEFAULT_STUDENTS.map(student=>({...student}));saveStudents();}
function saveStudents(){localStorage.setItem(STORAGE_KEY,JSON.stringify(students));}
const tbody=document.getElementById("studentTableBody");
const modal=document.getElementById("studentModal");
const form=document.getElementById("studentForm");
const search=document.getElementById("searchInput");
function escapeHTML(value){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));}
function renderStudents(){
  const term=search.value.trim().toLowerCase();
  const filtered=students.map((student,index)=>({...student,_index:index})).filter(s=>[s.id,s.name,s.email,s.course,s.year].some(value=>value.toLowerCase().includes(term)));
  tbody.innerHTML=filtered.map(s=>`<tr>
    <td>${escapeHTML(s.id)}</td><td>${escapeHTML(s.name)}</td><td>${escapeHTML(s.email)}</td>
    <td>${escapeHTML(s.course)}</td><td>${escapeHTML(s.year)}</td>
    <td><div class="table-actions"><button class="action-btn edit-btn" data-edit="${s._index}">Edit</button><button class="action-btn delete-btn" data-delete="${s._index}">Delete</button></div></td>
  </tr>`).join("");
  document.getElementById("totalCount").textContent=students.length;
  document.getElementById("showingCount").textContent=`Showing ${filtered.length} of ${students.length} students`;
  document.getElementById("emptyMessage").hidden=filtered.length!==0;
}
function openModal(student=null,index=""){
  form.reset();document.getElementById("studentFormMessage").textContent="";
  document.getElementById("studentIndex").value=index;
  document.getElementById("modalTitle").textContent=student?"Edit student":"Add student";
  if(student){
    document.getElementById("studentId").value=student.id;
    document.getElementById("studentName").value=student.name;
    document.getElementById("studentEmail").value=student.email;
    document.getElementById("studentCourse").value=student.course;
    document.getElementById("studentYear").value=student.year;
  }
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");
  document.getElementById("studentId").focus();
}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");}
document.getElementById("addStudentBtn").addEventListener("click",()=>openModal());
document.getElementById("closeModalBtn").addEventListener("click",closeModal);
document.getElementById("cancelBtn").addEventListener("click",closeModal);
modal.addEventListener("click",event=>{if(event.target.dataset.close)closeModal();});
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeModal();});
search.addEventListener("input",renderStudents);
tbody.addEventListener("click",event=>{
  const edit=event.target.dataset.edit, del=event.target.dataset.delete;
  if(edit!==undefined){openModal(students[Number(edit)],edit);}
  if(del!==undefined){
    const index=Number(del), student=students[index];
    if(confirm(`Delete ${student.name} (${student.id})?`)){students.splice(index,1);saveStudents();renderStudents();}
  }
});
form.addEventListener("submit",event=>{
  event.preventDefault();
  const index=document.getElementById("studentIndex").value;
  const record={
    id:document.getElementById("studentId").value.trim().toUpperCase(),
    name:document.getElementById("studentName").value.trim(),
    email:document.getElementById("studentEmail").value.trim(),
    course:document.getElementById("studentCourse").value,
    year:document.getElementById("studentYear").value
  };
  const duplicate=students.some((student,i)=>student.id.toLowerCase()===record.id.toLowerCase() && String(i)!==index);
  const message=document.getElementById("studentFormMessage");
  if(duplicate){message.textContent="This student ID already exists. Please use a unique ID.";return;}
  if(index===""){students.push(record);}else{students[Number(index)]=record;}
  saveStudents();renderStudents();closeModal();
});
renderStudents();
