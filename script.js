const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("daftar");

form.addEventListener("submit", function(event){
    event.preventDefault();
    const kegiatan = input.value.trim();

    if(kegiatan.trim()===""){
        errorMessage.textContent = "Field tidak boleh kosong!";
        input.classList.add("invalid");
        return;
    } else{
        errorMessage.textContent = "";
        input.classList.remove("invalid");
        input.classList.add("valid");
    }

    const li = document.createElement('li');
    li.textContent = kegiatan;

    li.addEventListener('click', function() {
        li.classList.toggle('selesai');
    });

    const hapusBtn = document.createElement('button');
    hapusBtn.textContent = 'Hapus';
    hapusBtn.style.marginLeft = '10px';
    hapusBtn.addEventListener('click', function() {
        daftar.removeChild(li);
    });

    li.appendChild(hapusBtn);
    daftar.appendChild(li);
    input.value = '';
});