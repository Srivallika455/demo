let todoListArray=[
    {task:"I have to attend the railway exam "},
    {task:"I have to attend the accenture exam"},
    {task:"I want to attend the capgemini exam"},
    {task:"I want to attend the seminar in bvc college"},
    {task:"I want to attend the meeting in Office"},
]
function display(){
    let refElem=document.getElementById("ref");
    let trs="";
    for(let ind in todoListArray)
    {
        trs+=`
        <tr>
        <td>${todoListArray[ind].task}</td>
        <td>
        <button onclick="deleteTask(${ind});">Delete</button>
        </td>
        </tr>

        `
    }
    let table=
    <table class="table">
        ${trs}
    </table>
    refElem.innerHTML=table;

}
display();

function addTask()
{
    let textBoxElem=document.getElementById("textBox");
    let obj={
        task:textBoxElem.value
    }
    todoListArray.push(obj);
    display();
    textBoxElem.value="";

}
let ind=0;
function editTask(index)
{
    
}