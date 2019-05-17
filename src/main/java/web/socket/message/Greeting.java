package web.socket.message;

import java.util.Date;

public class Greeting {

  private String content;
  private long time = new Date().getTime();

  public Greeting() {
  }

  public Greeting(String content) {
    this.content = content;
  }

  public String getContent() {
    return content;
  }

  public long getTime() {
    return time;
  }

  public void setTime(long time) {
    this.time = time;
  }
}