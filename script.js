let arr = [
    "i want to wake up at 6:30am",
    "i want to have breakfast at 9 am",
    "i want to go college at 9:30 am"
];
function display()
{
    let trs= "";
    for(let ind in arr)
    {
      trs += `
            <tr class = "row">
            <td class = "task-info">${arr[ind]}</td>
            <td>
            <button onclick = "deleteTask(${ind});" class = "del-btn"><i class="fa-solid fa-trash-can"></i>delete</button>
            </td>
            <td>
            <button onclcick = "editTask(${ind});" class = "edit-btn"><i class="fa-solid fa-pen-to-square"></i>edit</button>
            </td>
            </tr>
          `;  
    } 
        let refElem = document.getElementById("ref");
        refElem.innerHTML=
              `<table class = "data">
                  ${trs}
             </table>
             `;
}
display();

function deleteTask(index)
{
  let res= confirm("do you want to delete ?");
 if(res==false)
  {
  return ;
  }
  arr.splice(index,1);
  display();
  alert("deleted successfully");
}

function addTask(e)
{
    e.preventDefault();//to avoid refreshes page while submittting the form
    let allforms = document.forms;//we get all forms using forms
    let myForm = allforms.myForm;//we specify form using the name of the form
    let text = myForm.task;//select the text box by giving name
    let val = text.value;//we get the value of the text box
    arr.push(val);//we push the value into the array
    display();
    text.value= "";//after submitting the text box becomes empty
    alert("Added!");//its a popup after adding task
}

function editTask(ind)
{
    let ele = prompt(arr[ind]);
    arr[ind]=ele;
    display();

}