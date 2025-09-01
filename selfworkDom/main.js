// Crea una rubrica contenente una lista di contatti e con le seguenti funzionalita':
// Mostrare o nascondere la lista dei contatti
// Popolare la tabella con i contatti presenti nell’array di partenza
// Aggiungere un nuovo contatto
// Eliminare un contatto in rubrica
// Modificare un contatto presente in rubrica


// wrapper dei contatti 
let contactsWrapper = document.querySelector('#contactsWrapper');

// buttons 
let showContactsBtn = document.querySelector('#showContactsBtn');
let addContacBtn = document.querySelector('#addContacBtn');
let removeContactBtn = document.querySelector('#removeContactBtn');
let modifyContactBtn = document.querySelector('#modifyContactBtn');

// input 
let nameInput = document.querySelector('#nameInput');
let numberInput = document.querySelector('#numberInput');

// icons



// variabile d'appoggio 
let check = false;

const rubrica = {
  
  lista_contatti : [
    {contact_name : 'Karim', phone_number : 3375899},
    {contact_name : 'Ludo', phone_number : 3999434},
    {contact_name : 'Jayd', phone_number :  3648590},
    {contact_name : 'Argo', phone_number : 3748593},
    
    
  ],
  
  
  // mostro contatti 
  
  showContacts : function(){
    
    contactsWrapper.innerHTML = ``;
    this.lista_contatti.forEach((contatto) => {
      let div = document.createElement('div');
      div.classList.add('card-custom');
      div.innerHTML = `
          
          <p class="lead">${contatto.contact_name}</p>
          <p>${contatto.phone_number}</p>
          <i class="fa-solid fa-trash icon"></i>
    
    `;
      contactsWrapper.appendChild(div);
      
    });
    let icons = document.querySelectorAll('.icon');
    icons.forEach((icona, i)=>{
      icona.addEventListener('click',()=>{
       this.lista_contatti.splice (i, 1);
       this.showContacts();
      });
    })

    
  },
  
  addContact : function(newName, newNumber){
    if(newName && newNumber){
      this.lista_contatti.push({contact_name : newName, phone_number : newNumber});
      this.showContacts();
      if (check == false){
    check = true;
    showContactsBtn.innerHTML = 'Nascondi contatti';
  }
    }else{
      alert('devi inserire sia Nome che il Numero')
    }
  },

  removeContact : function(removedName){
    let name = this.lista_contatti.map((contatto)=> contatto.contact_name);
    let index = name.indexOf(removedName);
     if(index >= 0){
       this.lista_contatti.splice (index, 1);
    this.showContacts();
    if (check == false){
    check = true;
    showContactsBtn.innerHTML = 'Nascondi contatti';
  }
     }
  },


  modifyContact : function(nome, numero){
    this.lista_contatti.forEach(contatto=>{
      if(contatto.name == nome){
        contatto.number = numero;
      }

    })
  }
};



showContactsBtn.addEventListener('click',()=>{
  if (check == false){
    rubrica.showContacts();
    check = true;
    showContactsBtn.innerHTML = 'Nascondi contatti';
  }else{
    contactsWrapper.innerHTML = ``;
    check = false;
    showContactsBtn.innerHTML = 'Mostra contatti';
    
  }
});

addContacBtn.addEventListener('click', ()=>{
  rubrica.addContact(nameInput.value, numberInput.value);
  nameInput.value = '';
  numberInput.value = '';
  
});

 removeContactBtn.addEventListener('click',()=>{
  rubrica.removeContact(nameInput.value)
    nameInput.value = '';
    numberInput.value = '';
 });

 modifyContactBtn.addEventListener('click',()=>{
  rubrica.modifyContact(nameInput.value, numberInput.value)
  nameInput.value = '';
  numberInput.value = '';

 })
