var arr=[
    {
        dp:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bW9kZWx8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500",
        story:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG1vZGVsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500"
    },
    {
        dp:"https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fG1vZGVsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
        story:"https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG1vZGVsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500"
    },
     {
        dp:"https://images.unsplash.com/photo-1578632292335-df3abbb0d586?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fG1vZGVsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
        story:"https://images.unsplash.com/photo-1549570652-97324981a6fd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fG1vZGVsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500"
    },
    {
        dp:"https://images.unsplash.com/photo-1541519481457-763224276691?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fG1vZGVsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
        story:"https://plus.unsplash.com/premium_photo-1708110921398-1fc68e98eacc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDl8fG1vZGVsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500"
    }

];

let storiya=document.querySelector('#stories')

var clutter=""
arr.forEach((elem,idx)=>{
  clutter+=`<div class="story">
                <img id="${idx}" src="${elem.dp}" alt="">
            </div> `
})

storiya.innerHTML=clutter;

storiya.addEventListener('click',(dets)=>{
    document.querySelector('#full-screen').style.display="block";
    document.querySelector('#full-screen').style.backgroundImage=`url(${arr[dets.target.id].story})`
    
    setTimeout(()=>{
        document.querySelector('#full-screen').style.display="none";
    },2000)

})
