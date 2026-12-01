fn main() {
    // generate_context! caches the macOS dev icon; rebuild it when its source changes.
    println!("cargo:rerun-if-changed=icons");
    println!("cargo:rerun-if-changed=../src/i18n");
    let mut dictionaries: Vec<_> = std::fs::read_dir("../src/i18n").expect("interface dictionaries")
        .map(|entry| entry.expect("interface dictionary entry").path())
        .filter(|path| path.is_file() && path.extension().is_some_and(|extension| extension == "json"))
        .collect();
    dictionaries.sort();
    let mut registry = String::from("pub const DICTIONARIES: &[(&str, &str)] = &[\n");
    for path in dictionaries {
        let language = path.file_stem().and_then(|stem| stem.to_str()).expect("interface locale name");
        let source = path.canonicalize().expect("interface dictionary path");
        registry.push_str(&format!("({language:?}, include_str!({source:?})),\n"));
    }
    registry.push_str("];\n");
    let output = std::path::PathBuf::from(std::env::var_os("OUT_DIR").expect("build output directory"));
    std::fs::write(output.join("i18n.rs"), registry).expect("write interface dictionary registry");
    tauri_build::build()
}
