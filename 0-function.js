/**
 * 1. 자바스크립트 함수는 함수의 실제 매개변수가 될 수 있다.
 * 2. 자바스크립트 함수는 함수의 반환값이 될 수 있다.
 * 3. 자바스크립트 함수는 할당명령문의 대상이 될 수 있다.
 * 4. 자바스크립트 함수는 동일비교의 대상이 될 수 있다.
 */

function foo(arg){
    return arg;
}

function bar(){
    console.log('bar');
}

foo(bar) // var 함수를 반환
foo(bar)() // var 함수를 실행

/**
 * 기본값 매개변수 default function parameter
 * 나머지 매개변수 Rest parameter
 * arguments 
 */

function foo2(arg=1){
    console.log(arg);
}

foo2(); // 1

function foo3(arg, ...rest){
    console.log(rest);
    console.log(arguments); 
    // Arguments(4) [1, 2, 3, 4, callee: <accessor>, Symbol(Symbol.iterator): ƒ]
    // 0-function.js:33
}

foo3(); // []
foo3(1, 2, 3, 4); // [2, 3, 4] 배열로 반환

