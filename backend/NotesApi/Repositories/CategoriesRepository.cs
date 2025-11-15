using MongoDB.Driver;
using NotesApi.Models;

public class CategoriesRepository : ICategoriesRepository
{
    private readonly IMongoCollection<CategoryDocument> _categories;

    public CategoriesRepository(IMongoDatabase database)
    {
        // nombre de la colección en MongoDB
        _categories = database.GetCollection<CategoryDocument>("categories");
    }

    public async Task<List<CategoryDocument>> GetAllAsync()
    {
        return await _categories.Find(_ => true).ToListAsync();
    }

    public async Task<CategoryDocument?> GetByIdAsync(string id)
    {
        return await _categories.Find(c => c.Id == id).FirstOrDefaultAsync();
    }

    public async Task<CategoryDocument> CreateAsync(CategoryDocument category)
    {
        await _categories.InsertOneAsync(category);
        return category;
    }

    public async Task<bool> DeleteAsync(string id)
    {
        var result = await _categories.DeleteOneAsync(c => c.Id == id);
        return result.DeletedCount > 0;
    }
}
