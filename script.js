const input = document.getElementById('input')
const btn = document.getElementById('btn')
const list = document.getElementById('list')


btn.addEventListener('click',function(){
    const inputs = input.value;
    if(inputs === ''){
        return;
    }
    else{
        const li = document.createElement('li')
        li.textContent = inputs.trim();
        list.appendChild(li);

        const deleteBtn =   document.createElement('button')
        deleteBtn.textContent = 'Delete'
        li.appendChild(deleteBtn);

            deleteBtn.addEventListener('click',function(){
                li.remove()
            });

        document.querySelector('.main').style.display = 'block'
            input.value = ''
    
    }
   
    
});