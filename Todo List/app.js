var ul = document.getElementById('ul');

function todo() {
    var input = document.getElementById('inp')

    //create li

    var li = document.createElement('li');
    li.innerHTML = input.value
    ul.appendChild(li);

    //delete btn
    var dltbtn = document.createElement('button');
    dltbtn.innerHTML = 'Delete'
    li.appendChild(dltbtn);
    dltbtn.addEventListener('click', function () {
        dlt(this)
    })

    //edit btn
    var editbtn = document.createElement('button')
    editbtn.innerHTML = 'Edit'
    li.appendChild(editbtn)
    editbtn.addEventListener('click', function () {
        edit(this)
    })
}


function dlt(e) {
    e.parentNode.remove()
}
function edit(e) {
    var oldValue = e.parentNode.firstChild.nodeValue
    var newValue = prompt('new Value', oldValue);
    e.parentNode.firstChild.nodeValue = newValue
}