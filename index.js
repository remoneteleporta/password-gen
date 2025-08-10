const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let passwordEl= document.getElementById("pwd1")
let passwordEl1= document.getElementById("pwd2")
function generate(){
    let pass = ""
    let pass1 = ""
    let passlength = document.getElementById("pwdlen").value
    for(let i=0; i<passlength; i++)
    {
        pass += characters[Math.floor( Math.random() * 91 )]
        pass1 += characters[Math.floor( Math.random() * 91 )]
    }
    passwordEl.textContent = pass;
    passwordEl1.textContent = pass1;
}
function copyToClipboard(element) {
    const text = element.textContent.trim();
    navigator.clipboard.writeText(text).then(() => {
      document.getElementById("status").textContent = `Copied: ${text}`;
      setTimeout(() => {
        document.getElementById("status").textContent = '';
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy!', err);
    });
  }
