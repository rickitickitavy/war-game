package tests.web;

import org.apache.http.HttpResponse;
import org.apache.http.client.HttpClient;
import org.apache.http.client.methods.HttpGet;
import org.apache.http.impl.client.DefaultHttpClient;
import org.junit.Assert;
import org.junit.Test;

import java.io.IOException;
import java.net.URI;
import java.net.URISyntaxException;

/**
 * Проверка наличия всех ресурсов
 */
//@RunWith(SpringRunner.class)
//@SpringBootTest(classes = {TestResources.class})
//@ContextConfiguration(loader = AnnotationConfigContextLoader.class, classes = {TestMvcContextConfiguration.class})
//@TestPropertySource(locations = { "classpath:application.yml" })
public class TestResources {

//  @Value("${server.protocol:http}")
//  String protocol;
//
//  @LocalServerPort
//  private int port;

//  @Autowired


  private boolean isResourceAvailable(String resourceName){
    try {
      HttpClient httpClient = new DefaultHttpClient();
      HttpGet httpGet = new HttpGet(new URI("http://www.google.com"));
//      HttpGet httpGet = new HttpGet(new URI(protocol + "://localhost:" + port +"/" + resourceName));
      HttpResponse response = httpClient.execute(httpGet);
              if (response != null){

              }

    } catch (IOException | URISyntaxException mue){
      Assert.fail(mue.getMessage());
    }
    return false;
  }

   public void innerDoTest() {
    isResourceAvailable("");
  }

//  @Test
  public void doTest() {
    innerDoTest();
  }
}
