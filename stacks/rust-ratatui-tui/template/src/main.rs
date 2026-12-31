mod app;
mod ui;

use std::time::Duration;

use app::{App, Message};
use color_eyre::Result;
use crossterm::event::{self, Event, KeyCode, KeyEventKind};

fn handle_event() -> Result<Option<Message>> {
    if !event::poll(Duration::from_millis(100))? {
        return Ok(None);
    }
    if let Event::Key(key) = event::read()?
        && key.kind == KeyEventKind::Press
    {
        return Ok(match key.code {
            KeyCode::Char('q') | KeyCode::Esc => Some(Message::Quit),
            KeyCode::Up | KeyCode::Char('+') | KeyCode::Char('k') => Some(Message::Increment),
            KeyCode::Down | KeyCode::Char('-') | KeyCode::Char('j') => Some(Message::Decrement),
            _ => None,
        });
    }
    Ok(None)
}

fn main() -> Result<()> {
    color_eyre::install()?;
    let mut terminal = ratatui::init();
    let mut app = App::default();

    let run_result = (|| -> Result<()> {
        while !app.should_quit {
            terminal.draw(|frame| ui::render(&app, frame))?;
            if let Some(msg) = handle_event()? {
                app.update(msg);
            }
        }
        Ok(())
    })();

    ratatui::restore();
    run_result
}
