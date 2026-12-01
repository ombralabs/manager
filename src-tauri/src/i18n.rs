include!(concat!(env!("OUT_DIR"), "/i18n.rs"));

pub fn supported(language: &str) -> bool {
    DICTIONARIES.iter().any(|(locale, _)| *locale == language)
}
