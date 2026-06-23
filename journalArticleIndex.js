  const txt1 = document.getElementById('articleauthor');
  const txt2 = document.getElementById('articledate'); 
  const txt3 = document.getElementById('title');
  const txt4 = document.getElementById('nameofj');
  const txt5 = document.getElementById('volnumber');
  const txt6 = document.getElementById('issue');
  const txt7 = document.getElementById('pagenumber');
  const txt8 = document.getElementById('weburl');
  const txt9 = document.getElementById('webaccess');
  const listEl = document.querySelector('ul');

  const btn1 = document.getElementById('btn1');

  const out1 = document.getElementById('output1');
  const out2 = document.getElementById('output2');
  const out3 = document.getElementById('output3');
  const out4 = document.getElementById('output4');
  const out5 = document.getElementById('output5');
  const out6 = document.getElementById('output6');
  const out7 = document.getElementById('output7');
  const out8 = document.getElementById('output8');
  const out9 = document.getElementById('output9');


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

 txt9.addEventListener("change", () => {
  if (!txt9.value) {
    formattedDate = "";
    out9.textContent = "";
    return;
  }

  const date = new Date(txt9.value);

  formattedDate = date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  out9.textContent = `[Accessed ${formattedDate}]`;
}); //ChatGPT(2026)


  function fun1() {
    out1.textContent = `${txt1.value}.,`;
    out2.textContent = `${txt2.value}.`;
    out3.textContent = `${txt3.value}.`;
    out4.innerHTML = `<em>${txt4.value}</em>,`;
    out5.textContent = `[e-journal]${txt5.value}`;
    out6.textContent = `(${txt6.value}),`;
    out7.textContent = `pp. ${txt7.value}.`;
    out8.textContent = `Available at:<${txt8.value}>`;
    out9.textContent = `[Accessed ${formattedDate}]`;
      }


btn1.addEventListener('click', () => {
  fun1();

  // Build reference safely
  //Assistance from ChatGPT(2026)
  const reference = [
    htmlEscape(out1.textContent), // author
    htmlEscape(out2.textContent), // year
    htmlEscape(out3.textContent), // title
    out4.innerHTML,               // keep italics, name of journal 
    htmlEscape(out5.textContent), // vol
    htmlEscape(out6.textContent), // issue
    htmlEscape(out7.textContent), // page num
    htmlEscape(out8.textContent), // URL
    htmlEscape(out9.textContent)  // access date
  ].join(' ');

  if (reference.trim() !== '') {
    const li = document.createElement('li');
    li.innerHTML = reference;  // render HTML (italics) safely
    listEl.appendChild(li);
  }
});

//https://www.youtube.com/watch?v=cU8ExCAIo7U



  //https://www.geeksforgeeks.org/html/html-clearing-the-input-field/
  function clearInputs() {
    //document.getElementById('webauthor').value = '';
   // document.getElementById('webdate').value = '';
   // document.getElementById('webname').value = '';
   // document.getElementById('weburl').value = '';
   // document.getElementById('webaccess').value = '';
}


   function copyInputs() {
  // Get the text field
  var copyText = document.getElementById("myInput");

  // Select the text field
  copyText.select();
  copyText.setSelectionRange(0, 99999); // For mobile devices

  // Copy the text inside the text field
  navigator.clipboard.writeText(copyText.value);
  

}



  //If 'Enter' is pressed then it will display
  //txt1.addEventListener('keydown', function(e){
 // if (e.key === 'Enter') fun1();
 //});


