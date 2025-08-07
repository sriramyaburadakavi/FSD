function fun1(){
    return new promise (function(resolved){
        setTimeout (function(){
           resolved() ;
        },1000)
    })
}
function fun2(value){
    return new promise (function(resolved){
        setTimeout (function(){
           resolved() ;
        },1000)
    })
}
function fun3(value){
    return new promise (function(resolved){
        setTimeout (function(){
           resolved() ;
        },1000)
    })
}
fun1().then(function(){
    console.log("fun-1 completed");
    fun2().then(function(){
        console.log("fun-2 completed");
        fun3().then(function(){
            console.log("fun-3 completed")
        })
    })
})