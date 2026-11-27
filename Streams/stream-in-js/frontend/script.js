const input = document.querySelector("input")

const decoder=new TextDecoder()
input.addEventListener("change", async() => {
    const file = input.files[0];
    // const str=await file.text()
    // console.log(str)
    const str = file.stream()
    const reader = str.getReader();
    const rd= await reader.read()
    console.log(decoder.decode(rd.value))
    while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        console.log(value)
    }
})