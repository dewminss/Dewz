// function changeColor() {
//             let color = document.getElementById("color").value;
//             document.getElementById("myParagraph").style.color = color;
//         }


document.getElementById("myInput").addEventListener('keyup' , function(){
    document.getElementById("output").innerHTML = this.value;
});

//this refers to the element that recieves the event 
//in this case,its the input
//therefore,when the event is triggerd by the input, the output paragraph's value
//is changed to the inputs value

document.getElementById("box")
.addEventListener('mosueout', function(){
    this.Style.backgroundColor = 'red';
});

document.getElementById("box")
.addEventListener('dblclick', function(){
    this.Style.backgroundColor = 'green';
    this.style.color = 'white';
});