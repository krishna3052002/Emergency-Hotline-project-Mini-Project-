const callHistory = [];

function SaveCallData() {
    document.getElementById("call-history").innerHTML = ``;
    for (const call of callHistory) {
        const div = document.createElement('div');
        div.innerHTML = `<div class="flex items-start justify-between">
            <div>
              <div class="text-xs font-semibold text-gray-700">${call.name}</div>
              <div class="text-xs text-gray-400">${call.phn}</div>
            </div>
            <div class="text-[10px] text-gray-400 whitespace-nowrap ml-2 mt-0.5">${call.time}</div>
          </div>`

        document.getElementById("call-history").appendChild(div);
    }
}

document.getElementById('clear-btn').addEventListener('click',function(){
    document.getElementById("call-history").innerHTML = ``;
    callHistory.length=0;
})