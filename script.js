cons form = document.getElementById("myForm");
form.addEventListener("submit",function(e){
	e.preventDefault();

	let age = document.getElementById("age").value;
	let name = document.getElementById("name").value;

	// Validate inputs
	if(age === ""  || name.trin() === ""){
		alert("Please enter valid details");
		return;
	}

	// create a promise
	let checkAge = new Promise((resolve,reject)=>{
		setTimeout(()=>{
			if(Number(age) > 18){
				resolve(name);
			}else{
				reject(name);
			}
		},4000);
	});

	// Promise chaining
	checkAge.then((name)=>{
		alert(`Welcome , ${name}. You can vote.`);
	}).catch((name)=>{
		alert(`Oh sorry ${name}. You aren't old enough`);
	});
});