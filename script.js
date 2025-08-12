let text_1 = alert('Sizda hozir random sonlar chiqishni boshlaydi ^_~');

let randomSon = Math.round(Math.random( ) * 10);

let kopaytirishAmali = randomSon * 2;

let bolishAmali = randomSon / 2;

let qoldiq = randomSon % 3;

alert('Random orqali chiqqan son: ' + randomSon);

alert('Biz random sonni 2 ga bolmoqchimiz va kopaytirmoqchimiz!');

alert(
    'Random orqali chiqqan son: ' + randomSon + ' edi\n'+
    'Biz uni 2ga kopaytirib ' + kopaytirishAmali + ' sonini chiqardik\n'+
    'va shu sonni 2ga bolib ' + bolishAmali + ' sonini chiqardik\n'+
    'va shu sonni 3ga bolgandagi qoldiq: ' + qoldiq + ' sonini chiqardik'
);
