package api.entity.graphics;

/**
 * Информация о 3D модели
 */
public class ModelInfo {
  private String materialsFile;
  private String modelFile;
  private ModelType modelType;

  /**
   * файл материалов модели
   * @return
   */
  public String getMaterialsFile() {
    return materialsFile;
  }

  public ModelInfo setMaterialsFile(String materialsFile) {
    this.materialsFile = materialsFile;
    return this;
  }

  /**
   * Файл самой модели
   * @return
   */
  public String getModelFile() {
    return modelFile;
  }

  public ModelInfo setModelFile(String modelFile) {
    this.modelFile = modelFile;
    return this;
  }

  /**
   * Тип файла. На его основе выбирается загрузчик
   * @return
   */
  public ModelType getModelType() {
    return modelType;
  }

  public ModelInfo setModelType(ModelType modelType) {
    this.modelType = modelType;
    return this;
  }
}
