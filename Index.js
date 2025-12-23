  const txt1 = document.getElementById('webauthor');
  const txt2 = document.getElementById('webdate'); 
  const txt3 = document.getElementById('webname');
  const txt4 = document.getElementById('weburl');
  const txt5 = document.getElementById('webaccess');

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

  function fun1() {
    out1.textContent = `${txt1.value},`;
    out2.textContent = `${txt2.value}.`;
    out3.textContent = `${txt3.value}[online] Available at:`;
    out4.textContent = `<${txt4.value}>`;
    out5.textContent = `[Accessed ${txt5.value}]`;
      }

  btn1.addEventListener('click', fun1);


  //If 'Enter' is pressed then it will display
  //txt1.addEventListener('keydown', function(e){
 // if (e.key === 'Enter') fun1();
 //});


