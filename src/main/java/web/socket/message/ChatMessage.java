package web.socket.message;

import java.util.Date;

public class ChatMessage {
  private String name;
  private Date dateTime = new Date();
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

  public Date getDateTime() {
    return dateTime;
  }

  public void setDateTime(Date dateTime) {
    this.dateTime = dateTime;
  }

  public String getMessage() {
    return message;
  }

  public void setMessage(String message) {
    this.message = message;
  }
}
