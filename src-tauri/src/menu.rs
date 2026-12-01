//! Меню приложения со своим пунктом «Выйти»: Cmd+Q должен спросить про запущенные профили.
use tauri::menu::{MenuBuilder, MenuItemBuilder, SubmenuBuilder};
use tauri::{AppHandle, Runtime};

pub const QUIT: &str = "quit";

fn dictionary(language: &str) -> serde_json::Value {
    let (_, text) = crate::i18n::DICTIONARIES.iter()
        .find(|(locale, _)| *locale == language)
        .or_else(|| crate::i18n::DICTIONARIES.iter().find(|(locale, _)| *locale == "ru"))
        .expect("Russian interface dictionary");
    serde_json::from_str(text).expect("valid embedded interface dictionary")
}

pub fn install<R: Runtime>(app: &AppHandle<R>, language: &str) -> tauri::Result<()> {
    let dictionary = dictionary(language);
    let text = |key: &str| dictionary["menu"][key].as_str().expect("translated native menu label");
    let quit = MenuItemBuilder::with_id(QUIT, text("quit")).accelerator("CmdOrCtrl+Q").build(app)?;
    let app_menu = SubmenuBuilder::new(app, "Ombra").about_with_text(text("about"), None);
    #[cfg(target_os = "macos")]
    let app_menu = app_menu
        .separator()
        .hide_with_text(text("hide"))
        .hide_others_with_text(text("hideOthers"))
        .show_all_with_text(text("showAll"));
    let app_menu = app_menu.separator().item(&quit).build()?;
    // Без меню «Правка» в полях ввода не работают Cmd+C и Cmd+V.
    let edit_menu = SubmenuBuilder::new(app, text("edit"));
    #[cfg(not(target_os = "linux"))]
    let edit_menu = edit_menu
        .undo_with_text(text("undo"))
        .redo_with_text(text("redo"))
        .separator();
    let edit_menu = edit_menu
        .cut_with_text(text("cut"))
        .copy_with_text(text("copy"))
        .paste_with_text(text("paste"))
        .select_all_with_text(text("selectAll"))
        .build()?;
    let menu = MenuBuilder::new(app).items(&[&app_menu, &edit_menu]);
    // GTK does not implement the predefined minimize/close menu items.
    #[cfg(not(target_os = "linux"))]
    let menu = {
        let window_menu = SubmenuBuilder::new(app, text("window"))
            .minimize_with_text(text("minimize"))
            .close_window_with_text(text("closeWindow"))
            .build()?;
        menu.item(&window_menu)
    };
    app.set_menu(menu.build()?)?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn every_native_menu_label_is_translated() {
        for (language, source) in crate::i18n::DICTIONARIES {
            let dictionary = dictionary(language);
            let expected: serde_json::Value = serde_json::from_str(source).unwrap();
            assert_eq!(dictionary["menu"], expected["menu"], "native menu uses {language}.json");
            for key in ["quit", "edit", "window", "about", "hide", "hideOthers", "showAll", "undo", "redo", "cut", "copy", "paste", "selectAll", "minimize", "closeWindow"] {
                assert!(dictionary["menu"][key].as_str().is_some_and(|text| !text.is_empty()), "missing menu.{key} in {language}.json");
            }
        }
        assert_eq!(dictionary("en")["menu"]["quit"], "Quit Ombra");
        assert_eq!(dictionary("xx-Unknown")["menu"], dictionary("ru")["menu"]);
    }
}
