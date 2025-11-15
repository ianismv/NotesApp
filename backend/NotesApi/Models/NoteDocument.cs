using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using NotesApi.Models;

namespace NotesApi.Models
{
    public class NoteDocument
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string Id { get; set; } = string.Empty;

        [BsonElement("title")]
        public string Title { get; set; } = string.Empty;

        [BsonElement("content")]
        public string Content { get; set; } = string.Empty;

        [BsonElement("archived")]
        public bool Archived { get; set; } = false;

        [BsonElement("categories")]
        public List<CategoryDocument> Categories { get; set; } = new();

        [BsonElement("userId")]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? UserId { get; set; }

        [BsonElement("createdAt")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [BsonElement("updatedAt")]
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}