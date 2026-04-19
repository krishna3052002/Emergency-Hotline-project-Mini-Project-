
// for favorite button
document.addEventListener('click', function (e) {
    if (e.target.classList.contains('fvrt')) {
        if (e.target.classList.contains('text-red-400')) {
            const currentCount = getInnerTextByID("fvrt-count");
            const total_cnt = currentCount - 1;
            setInnerTextByID("fvrt-count", total_cnt);
            e.target.classList.remove("text-red-400");
        }
        else {
            const currentCount = getInnerTextByID("fvrt-count");
            const total_cnt = currentCount + 1;
            setInnerTextByID("fvrt-count", total_cnt);
            e.target.classList.add("text-red-400");
        }
    }
});

// Call button work without querySelector
// document.addEventListener('click', function (e) {
//     if (e.target.classList.contains('call-btn')) {
//         const currentCoins = getInnerTextByID('coins');
//         const callbtn = e.target;
//         const parent = callbtn.parentNode.parentNode;
//         const childs = parent.children;
//         let phnNumber;
//         let serviceName;

//         if (currentCoins >= 20) {

//             for (const child of childs) {
//                 if (child.classList.contains('phn-number')) {
//                     phnNumber = child.innerText;
//                     console.log(child);
//                 }
//                 if (child.classList.contains('service-name')) {
//                     serviceName = child.innerText;
//                 }

//             }
//             let currentCoins = getInnerTextByID('coins');
//             currentCoins = currentCoins - 20;
//             setInnerTextByID("coins", currentCoins);
//             const curretTime = new Date().toLocaleTimeString();
//             const data = {
//                 name: serviceName,
//                 phn: phnNumber,
//                 time: curretTime
//             };
//             callHistory.push(data);
//             SaveCallData();
//             window.alert("📞Calling " + serviceName + " at " + phnNumber);


//         }
//         else {
//             window.alert("Insufficient Coins!");
//         }
//     }
// });






// for call button work



document.addEventListener('click', function (e) {
    if (e.target.classList.contains('call-btn')) {
        const currentCoins = getInnerTextByID('coins');
        const callbtn = e.target;
        const parent = callbtn.closest('.card');

        let phnNumber;
        let serviceName;

        if (currentCoins >= 20) {
            // currentCoins=currentCoins-20;
            // window.alert("Calling",e.target.)

            phnNumber = parent.querySelector('.phn-number').innerText;
            serviceName = parent.querySelector('.service-name').innerText;
            const curretTime = new Date().toLocaleTimeString();


            let currentCoins = getInnerTextByID('coins');
            currentCoins = currentCoins - 20;
            setInnerTextByID("coins", currentCoins);

            const data = {
                name: serviceName,
                phn: phnNumber,
                time: curretTime
            };


            callHistory.push(data);
            SaveCallData();
            window.alert("📞Calling " + serviceName + " at " + phnNumber);


        }
        else {
            window.alert("Insufficient Coins!");
        }
    }
});


document.addEventListener('click', function (event) {
    if (event.target.classList.contains('copy-btn')) {
        const btn = event.target;
        const parent = btn.closest('.card');
        const phnNumber = parent.querySelector('.phn-number').innerText;

        navigator.clipboard.writeText(phnNumber).then(() => {
            alert(`Copied: ${phnNumber}`);
            let currentCopyCnt= getInnerTextByID('copy-cnt');
            currentCopyCnt=currentCopyCnt+1;
            setInnerTextByID('copy-cnt',currentCopyCnt);

        }).catch(err => {
            console.error("Copy faild", err);
        });
    }
})
