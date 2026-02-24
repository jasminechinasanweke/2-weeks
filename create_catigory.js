let cat_name = document.getElementById("cat_name")
let cat_img = document.getElementById("cat_img")
let create_cat_btn= document.getElementById("create_cat_btn")
// let CORS_PROXY = 'https://corsproxy.io/?'
let merchant_id = "693aa9c1f315dc30e1d8049c"

create_cat_btn.addEventListener("click",  async (e) =>{
    e.preventDefault();
 let user_obj = {
            merchant_id: merchant_id,
            name: cat_name.value,
            image:cat_img.value,
        };

        console.log(JSON.stringify(user_obj));
    try {
        const resp = await fetch(("http://ecommerce.reworkstaging.name.ng/v2/categories"), {
            method: "POST",
            body: JSON.stringify(user_obj),
            headers:{"content-type":"application/json"}
        });
        const data = await resp.json();
        console.log(data);
         alert("catigory successfully");
        // window.location.href = "./Login.html";
    } catch (err) {
         alert("An error occurred");
        console.log(err);
    }
})
    