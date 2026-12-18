/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */


//variables de la paraula correcta, la lletra incorrecta i la vida.
    var Paraula = "";
    var Lletres = "";
    var Vides = 7;
          

        //aquesta function és per a comprovar la lletra posada en l'input i posar-la en Paraules o Lletres.
function comprova() {
        //valor a la lletra posada en l'input
              var  lletra = document.getElementById("lletra").value;
              document.getElementById("lletra").value = "";
        //totes les lletres seran minúscules
              lletra = lletra.toLowerCase();
              
        //lleva tots els accents i dieresis
              switch(lletra) {
                case "á":
                case "à":
                    lletra="a";
                    break;
                case "é":
                case "è":
                    lletra="e";
                    break;
                case "í":
                case "ï":
                    lletra="i";
                    break;
                case "ó":
                case "ò":
                    lletra="o";
                    break;
                case "ú":
                case "ü":
                    lletra="u";
                    break;
                  
           default:
                  break;
              }
        //si la lletra és major o igual que la "a" i menor o igual que la "m" en valor ASCII o la "ç".
              if (((lletra >= "a") && (lletra <= "m")) || (lletra == "ç") ) {
        //audio miau per saber que has encertat          
                document.getElementById("miau").play();
        //t'alerta posant que has encertat
                window.alert("Has encertat!");
                
        //i posa la lletra en el div de Paraula perquè sàpigues quals has encertat.
                MostraMoixAcertat();
                Paraula = Paraula + lletra + " ";
                document.getElementById("Paraula").innerHTML = Paraula;
        //però si la lletra és major o igual que la "n" i menor o igual que la "z" en valor ASCII o la "ñ".      
              } else   if ((lletra >= "n") && (lletra <= "z")  || (lletra == "ñ")) {
                document.getElementById("boom_cloud").play(); 
        //t'alerta que has fallat, et posa la lletra en el div de Lletres perquè es vegi i et resta 1 vida.          
                window.alert("Has fallat!");
                document.getElementById("clock_ticking").play();
                Lletres = Lletres + lletra + " ";
                Vides = Vides - 1;
                MostraImg();
                MostraMoixFallat();
                document.getElementById("Lletres").innerHTML = Lletres;
                document.getElementById("Vides").innerHTML = "&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp" + Vides;
                
              }
        //i si la lletra és un nombre o un caràcter especial t'alerta que no és valgut.   
              else {
                window.alert("Caràcter invalid");
                
              }
        //t'alerta que has perdut i truca una function si les vides són menors o iguals que 0.      
                if (Vides <= 0){
                  document.getElementById("cat-fight").play();
                  document.getElementById("bell_toll_x3").play();
                  window.alert("Has perdut");
                  AturaTot();
                }
        //però si en la paraula hi ha 7 lletres correctes posades, truca una function i t'alerta que has guanyat.        
                if (Paraula.length >= 14) {
                  document.getElementById("cheer").play();  
                  window.alert("Has guanyat");
                  AturaTot();
                }
        //et posa el so del rellotge, per indicar que està esperant una resposta        
                else {
                    document.getElementById("clock_ticking").play();
                }
          }
        //aquesta és la function utilitzada per a guanyar o perdre, desabilita l'input i el button de comprovar.  
function AturaTot() {
              document.getElementById("lletra").disabled = true;
              document.getElementById("comprovar").disabled = true;
            }
        //amaga totes les imatges onload de la pagina.    
function AmagaImg() {
              document.getElementById("ahorcado_0").hidden = true;
               document.getElementById("ahorcado_1").hidden = true;
              document.getElementById("ahorcado_2").hidden = true;
               document.getElementById("ahorcado_3").hidden = true;
              document.getElementById("ahorcado_4").hidden = true;
               document.getElementById("ahorcado_5").hidden = true;
              document.getElementById("ahorcado_6").hidden = true;
              
              //document.getElementById("disfraz3").hidden = true;
               document.getElementById("disfraz2").hidden = true;
              document.getElementById("disfraz1").hidden = true; 
            }
        //Mostra la imatge que toca respecte a les vides que tens.  
function MostraImg() {
                switch (Vides) {
                    case 6:
                        document.getElementById("ahorcado_6").hidden = false;
                        break;
                    case 5:
                        document.getElementById("ahorcado_6").hidden = true;
                        document.getElementById("ahorcado_5").hidden = false;
                        break;
                    case 4:
                        document.getElementById("ahorcado_5").hidden = true;
                        document.getElementById("ahorcado_4").hidden = false;
                        break;
                    case 3:
                        document.getElementById("ahorcado_4").hidden = true;
                        document.getElementById("ahorcado_3").hidden = false;
                        break;
                    case 2:
                        document.getElementById("ahorcado_3").hidden = true;
                        document.getElementById("ahorcado_2").hidden = false;
                        break;
                    case 1:
                        document.getElementById("ahorcado_2").hidden = true;
                        document.getElementById("ahorcado_1").hidden = false;
                        break;
                    case 0:
                        document.getElementById("ahorcado_1").hidden = true;
                        document.getElementById("ahorcado_0").hidden = false;
                        break;
                }
            }
function MostraMoixAcertat() {
    document.getElementById("disfraz3").hidden = true;
    document.getElementById("disfraz1").hidden = true;
    document.getElementById("disfraz2").hidden = false;
}            
function MostraMoixFallat() {
    document.getElementById("disfraz3").hidden = true;
    document.getElementById("disfraz2").hidden = true;
    document.getElementById("disfraz1").hidden = false;
}            
function BellTollX3() {
    
}
 window.onkeypress = function (evObject) {
                if (evObject.keyCode === 13) { comprova();}
            };
                
                if (confirm('Anam a la quinta forca?') === false) {
              document.body.style.backgroundImage = "url('img/fondo1.png')";
            };  