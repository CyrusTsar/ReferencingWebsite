  const txt1 = document.getElementById('vidauthor');
  const txt2 = document.getElementById('viddate'); 
  const txt3 = document.getElementById('vidname');
  const txt4 = document.getElementById('vidurl');
  const txt5 = document.getElementById('vidaccess');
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
    out3.innerHTML = `<em>${txt3.value}</em>`;
    out4.textContent = `[video online] Available at:<${txt4.value}>`;
    out5.textContent = `[Accessed ${formattedDate}]`;
      }


btn1.addEventListener('click', () => {
  fun1();

  // Build reference safely
  //Assistance from ChatGPT(2026)
  const reference = [
    htmlEscape(out1.textContent), // title
    htmlEscape(out2.textContent), // year
    out3.innerHTML,               // keep italics
    htmlEscape(out4.textContent), // URL
    htmlEscape(out5.textContent)  // access date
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
    document.getElementById('vidauthor').value = '';
    document.getElementById('viddate').value = '';
    document.getElementById('vidname').value = '';
    document.getElementById('vidurl').value = '';
    document.getElementById('vidaccess').value = '';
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


