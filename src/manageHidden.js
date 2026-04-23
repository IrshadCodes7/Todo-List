function addHidden(args){
    args.forEach(arg=>{
        arg.classList.add('hidden');
    });
}

function removeHidden(args){
    args.forEach(arg=>{
        arg.classList.remove('hidden');
    });
}

export {addHidden,removeHidden}
