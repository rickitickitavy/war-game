package api.entity.graphics;

/**
 * Информация о графике объекта
 */
public class GraphicsInfo {
  private ModelInfo baseViewModel;

  /**
   * Модель для представления на постаменте и на выборе класса нового героя
   * @return
   */
  public ModelInfo getBaseViewModel() {
    return baseViewModel;
  }

  public GraphicsInfo setBaseViewModel(ModelInfo baseViewModel) {
    this.baseViewModel = baseViewModel;
    return this;
  }
}
