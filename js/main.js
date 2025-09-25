var siteNameInput =document.getElementById('siteNameInput')
var siteUrlInput =document.getElementById('siteUrlInput')

 var siteList=[];

//Create //
 function addSite(){
 var site={
    Name: siteNameInput.value,
    urlInpt: siteUrlInput.value,
 }
 siteList.push(site)
   displaySite()
  clearSite()

console.log(site)
 }
 function clearSite(){
  siteNameInput.value=""
  siteUrlInput.value=""
  }
 //Read //
  function displaySite(){
      cartona=''
        for( var i=0 ;i< siteList.length ;i ++){
        cartona += `<tr>
        <td>${i}</td>
      <td>${siteList [i].Name}</td>
      <td>${siteList [i].urlInpt}</td>
      <td>
      <button  onClick = "dleateItem(${i})"  class="btn btn-outline-danger"> Delete</button>
      </td>
    </tr>`
    }
    document.getElementById('dataTable').innerHTML=cartona
}
//Delete //
function dleateItem(index){
   siteList.splice(index,1)
   displaySite()

}
