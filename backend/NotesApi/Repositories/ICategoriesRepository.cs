using NotesApi.Models;

public interface ICategoriesRepository
{
    Task<List<CategoryDocument>> GetAllAsync();
    Task<CategoryDocument?> GetByIdAsync(string id);
    Task<CategoryDocument> CreateAsync(CategoryDocument category);
    Task<bool> DeleteAsync(string id);
}
