const inputEl = document.getElementById("inputId")   
const nameEl = document.getElementById("nameEl") 
const emailEl = document.getElementById("emailEl")
function changeTheForm(){
      inputEl.style.color="green"
}
async function submittingTheForm(event){ 
    event.preventDefault() 
   //console.log(inputEl.value)   
   const file = inputEl.value 
   if(!file){
      alert("please select a file first!");
   } 
     const formData = new FormData()
     formData.append("myFile", inputEl.files[0]); // ✅ attach the file  
     formData.append("nameEl",nameEl.value)
     formData.append("emailEl",emailEl.value)
     console.log(formData) 
   try{
        const response = await fetch("http://localhost:3000/upload",{
               method:"POST", 
               body:formData
        }) 
        const result = await response.json()
        console.log("Server response is:", result)
        //alert("✅ File uploaded successfully!")   
   } 
   catch(error){
        console.error("Upload failed:", error);
        alert("❌ File upload failed!");
   }
      console.log("hi Ganesh how are you i am fine ")  
}  