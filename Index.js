  const txt1 = document.getElementById('webauthor');
  const txt2 = document.getElementById('webdate'); 
  const txt3 = document.getElementById('webname');
  const txt4 = document.getElementById('weburl');
  const txt5 = document.getElementById('webaccess');
  const listEl = document.querySelector('ul');

  const btn1 = document.getElementById('btn1');

  const out1 = document.getElementById('output1');
  const out2 = document.getElementById('output2');
  const out3 = document.getElementById('output3');
  const out4 = document.getElementById('output4');
  const out5 = document.getElementById('output5');


  // Source - https://stackoverflow.com/a
  // Posted by Bharat Ranpariya, modified by community. See post 'Timeline' for change history
  // Retrieved 2025-11-23, License - CC BY-SA 3.0

  var s = "#include&lt;iostream.h&gt; #include&lt;conio.h&gt;"; 
  var s1 = "#include<iostream.h> #include<conio.h>";        

 // Source - https://stackoverflow.com/a
 // Posted by user1114, modified by community. See post 'Timeline' for change history
 // Retrieved 2025-11-23, License - CC BY-SA 4.0

function htmlEscape(text) {
   const add = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    };
    return String(text).replace(/[&<>"']/g, a => add[a]);
  }

 txt5.addEventListener("change", () => {
  if (!txt5.value) {
    formattedDate = "";
    out5.textContent = "";
    return;
  }

  const date = new Date(txt5.value);

  formattedDate = date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  out5.textContent = `[Accessed ${formattedDate}]`;
}); //ChatGPT(2026)


  function fun1() {
    out1.textContent = `${txt1.value},`;
    out2.textContent = `${txt2.value}.`;
    out3.textContent = `${txt3.value}[online] Available at:`;
    out4.textContent = `<${txt4.value}>`;
    out5.textContent = `[Accessed ${formattedDate}]`;
      }


btn1.addEventListener('click', () => {
  fun1();

  const reference = [
    out1.textContent,
    out2.textContent,
    out3.textContent,
    out4.textContent,
    out5.textContent
  ].join(' ');

  if (reference.trim() !== '') {
    const li = document.createElement('li');
    li.textContent = reference; // fixes the < >
    listEl.appendChild(li);
  }
});
//https://www.youtube.com/watch?v=cU8ExCAIo7U



  //https://www.geeksforgeeks.org/html/html-clearing-the-input-field/
  function clearInputs() {
    document.getElementById('webauthor').value = '';
    document.getElementById('webdate').value = '';
    document.getElementById('webname').value = '';
    document.getElementById('weburl').value = '';
    document.getElementById('webaccess').value = '';
}



  //If 'Enter' is pressed then it will display
  //txt1.addEventListener('keydown', function(e){
 // if (e.key === 'Enter') fun1();
 //});


