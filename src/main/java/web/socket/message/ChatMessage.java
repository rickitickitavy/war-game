package web.socket.message;

import java.util.Date;

public class ChatMessage {
  private String name;
  private Long dateTime = new Date().getTime();
  private String message;

  public ChatMessage() {
  }

  public ChatMessage(String name, String message) {
    this.name = name;
    this.message = message;
  }

  public String getName() {
    return name;
  }

  public void setName(String name) {
    this.name = name;
  }

  public Long getDateTime() {
    return dateTime;
  }

  public void setDateTime(Long dateTime) {
    this.dateTime = dateTime;
  }

  public String getMessage() {
    return message;
  }

  public void setMessage(String message) {
    this.message = message;
  }
}
