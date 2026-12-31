#[derive(Debug, Default, Clone, PartialEq, Eq)]
pub struct App {
    pub counter: i64,
    pub should_quit: bool,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Message {
    Increment,
    Decrement,
    Quit,
}

impl App {
    pub fn update(&mut self, msg: Message) {
        match msg {
            Message::Increment => self.counter = self.counter.saturating_add(1),
            Message::Decrement => self.counter = self.counter.saturating_sub(1),
            Message::Quit => self.should_quit = true,
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn updates_counter_and_quit_state() {
        let mut app = App::default();
        app.update(Message::Increment);
        app.update(Message::Increment);
        app.update(Message::Decrement);
        assert_eq!(app.counter, 1);
        app.update(Message::Quit);
        assert!(app.should_quit);
    }
}
