console.log("BCC App prête");

const toggleBtn = document.getElementById("toggle-balance");
const balanceText = document.getElementById("balance-text");

let visible = true;

toggleBtn.addEventListener("click", () => {

  if(visible){

    balanceText.innerHTML = "••••••••";

    toggleBtn.innerHTML = "🙈";

    visible = false;

  }else{

    balanceText.innerHTML = "125 000 FCFA";

    toggleBtn.innerHTML = "👁";

    visible = true;

  }

});
