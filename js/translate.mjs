import { initOpenccRust, getConverter } from "https://esm.sh/opencc-rust@latest"

let converter = null;

export async function translateFromUrl(url) {
    const lyric = await (await fetch(url)).text();
    const converted = converter.convert(lyric);
    return converted;
}

export async function init(){
    await initOpenccRust();
    converter = getConverter();
}
