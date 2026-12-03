// SUMA: obliczy i wyświetli na ekran sumę 2 liczb całkowitych podanych przez użytkownika.
let a = parseInt(prompt("Podaj pierwszą cyfrę"));
let b = parseInt(prompt("Podaj drugą cyfrę"));
let c = parseInt(prompt("Podaj trzecią liczbę"), 10);

function suma() {
    document.write("SUMA <br>" + (a+b) + "<br><br>");
} suma();

// PODSTAWY: obliczy różnicę, iloczyn i iloraz 2 liczb podanych przez użytkownika.
function podstawy() {
    let roznica = (a-b);
    let iloczyn = (a*b);
    let iloraz = (a/b);

    document.write("PODSTAWY <br> Różnica: " + roznica + " Iloczyn: " + iloczyn + " iloraz: " +iloraz + "<br><br>")
} podstawy()

//KALKULATOR: Obliczy wybrane przez użytkownika działanie (suma, różnica, iloczyn lub iloraz) z dwóch podanych przez użytkownika liczb. Wynik działania umieści w kontenerze o id wynik.
function kalkulator() {
    let operacja = prompt("Podaj operację (+-*/):")
    let wynik = document.getElementById("wynik").innerHTML
    wynik += "KALKULATOR <br>"

    if(operacja == "+"){
        wynik += (a+b);
    } else if(operacja == "-"){
        wynik += (a-b)
    } else if(operacja == "*"){
        wynik += (a*b)
    } else if(operacja == "/"){
        wynik += (a/b)
    }
} kalkulator()

//MAKS: wypisze na ekran wartość największej spośród 3 liczb podanych przez użytkownika.
function maks() {
    
    let najwieksza = a;

    if (b > najwieksza) {
        najwieksza = b;
    }
    if (c > najwieksza) {
        najwieksza = c;
    }

    document.write("MAKS <br> Największa liczba: " + najwieksza + "<br><br>");
} maks();

//WZROST: wczyta od użytkownika wzrost, następnie wypisze na ekran komunikat klasyfikujący wzrost do jednej z trzech kategorii: < 150cm niski, > 180cm wysoki lub w pozostałych przypadkach średni.

let height = prompt("Podaj wzrost: (w centymetrach)")
function wzrost() {
    
    if(height < 150){
        document.write("Jesteś niski")
    } else if (height > 180){
        document.write("Jesteś wysoki")
    } else { document.write("Średni")}

    document.write("<br><br>")
} wzrost()

//BMI: wczyta od użytkownika wartość wzrostu (cm) oraz wagi (kg), następnie obliczy wartość BMI (kg/m2). W kontenerze wynik program umieści wartość BMI wraz z komentarzem:
//– BMI <div 18,5: za mało!
//– BMI > 25: za dużo!
//– pomiędzy: OK!

let waga = prompt("podaj wagę w kilogramach: ");
function BMI() {
    let wzrostM = parseFloat(height) / 100; // zamienić z cm do m
    let bmi = parseFloat(waga) / Math.pow(wzrostM, 2);
    let komentarz;

    if (bmi < 18.5) {
        komentarz = "za mało!";
    } else if (bmi > 25) {
        komentarz = "za dużo!";
    } else {
        komentarz = "OK!";
    }

    
    document.write("BMI: " + bmi.toFixed(1) + " " + komentarz);
} BMI();

//STARSZY: wczyta z 2 pól tekstowych daty urodzenia dwóch osób, następnie wypisze komunikat w wyskakującym okienku z informacją, która z tych osób jest starsza
function starszy() {
    let data1 = new Date("2008-12-17");
    let data2 = new Date("2009-02-19"); // format ROK-Miesiąc-dzień

    document.write("<br><br>STARSZY")
    if (data1 < data2){
        document.write("<br> Pierwsza osoba jest starsza")
    } else if (data1 > data2){
        document.write("<br> Druga osoba jest starsza");
    } else document.write("<br> Obydwie osoby urodziły się tego samego dnia.")
} starszy()

//PRZESTEPNY: program wczyta jako parametr wejściowy funkcji rok. W konsoli wypisze informację, czy dany rok jest przestępny, czy nie.
let rok = parseInt(prompt("Podaj rok: "));
function przestepny(rok){
    document.write("<br><br>PRZESTEPNY<br>")

    if(rok%400 === 0 || (rok % 4 === 0 && rok % 100 !== 0)){
        document.write(rok + " jest rokiem przestępnym.");
    } else {
        document.write(rok + " nie jest rokiem przestępnym.");
    }
} przestepny(rok);

//SIŁA: wczyta z pola tekstowego hasło podane przez użytkownika, następnie bezpośrednio pod tym polem wypisze informację o jego sile:
//– do 4 znaków hasło słabe
//– do 8 znaków hasło średnie
//– 8 lub więcej znaków hasło mocne
//– brak cyfry hasło słabe
//– brak dużej litery hasło słabe
//– brak małej litery hasło słabe
//– brak znaku specjalnego hasło słabe
document.write("<br><br>SIŁA<br>")
let haslo = prompt("Podaj hasło: ");
document.write("Siła hasla: ");

function sila(){
    let cyfra = false;
    let duza = false;
    let mala = false;
    let specjalny = false;

    for (let i = 0; i < haslo.length; i++){
        if("0123456789".indexOf(haslo[i]) >= 0) 
            cyfra = true;
        if("ABCDEFGHIJKLMNOPQRSTUVWXYZ".indexOf(haslo[i]) >= 0) 
            duza = true;
        if("abcdefghijklmnopqrstuvwxyz".indexOf(haslo[i]) >= 0)
            mala = true;
        if("!@#$%^&*()".indexOf(haslo[i]) >= 0)
            specjalny = true;
    }

    if (haslo.length <= 4 || !cyfra || !duza || !mala || !specjalny){
        document.write("słabe");
    } else if (haslo.length < 8){
        document.write("średnie");
    } else {
        document.write("mocne");
    }
} sila()

//TROJKAT: wczyta od użytkownika 3 liczby całkowite, następnie wypisze w konsoli, czy jeśli przyjąć, że są to długości boków, czy dałoby się utworzyć z nich trójkąt
document.write("<br><br>TRÓJKĄT<br>")
function trojkat(a, b, c){
    if(a > 0 && b > 0 && c > 0 && a+b > c && a+c > b && b+c > a){
        document.write("Można utworzyć trójkąt z tych boków.");
    } else {
        document.write("Nie można utworzyć trójkąta.");
    }
} trojkat(a,b,c);

//SZYFR: program wczytuje litery w momencie każdorazowego naciśnięcia klawisza tekst z pola tekstowego, następnie szyfruje je i wypisuje po prawej stronie pola tekstowego na ekran. Szyfrowanie ma się odbywać w taki sposób, aby litera zaszyfrowana była przesunięciem o 2 względem alfabetu (zapętlenie), np. a -> c, k->m, z->b.
document.write("<br><br>SZYFR<br>");
document.write("Tekst: <input id='tekst' onkeyup='szyfruj()'>");
document.write("<span id='wynikSzyfru' style='margin-left:20px;'></span>");
function szyfruj(){
    let tekst = document.getElementById("tekst").value;
    let alfabet = "abcdefghijklmnopqrstuvwxyz";
    let wynik = "";

    for(let i = 0; i < tekst.length; i++){
        let miejsce = alfabet.indexOf(tekst[i]);

        if (miejsce == -1){
            wynik += tekst[i];
        } else {
            miejsce += 2;
            if(miejsce >= alfabet.length) miejsce -= alfabet.length;
            wynik += alfabet[miejsce];
        }
    }

    document.getElementById("wynikSzyfru").innerHTML = wynik;
} szyfruj()
