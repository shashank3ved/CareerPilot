using System.Text;

namespace CareerPilot.API.Helpers;

public class ResumeFileStorage
{
    private readonly string _storagePath;

    private const long MaxFileSize = 5 * 1024 * 1024; // 5 MB

    private static readonly string[] AllowedExtensions = [".pdf", ".docx"];

    public ResumeFileStorage(IWebHostEnvironment environment)
    {
        _storagePath = Path.Combine(
            environment.ContentRootPath,
            "Storage",
            "Resumes"
        );
    }

    public async Task<(string FilePath, string StoredFileName)> SaveAsync(
        IFormFile file)
    {
        if (file == null || file.Length == 0)
            throw new ArgumentException("Please select a file.");

        if (file.Length > MaxFileSize)
            throw new ArgumentException("File size cannot exceed 5 MB.");

        var extension = Path.GetExtension(file.FileName).ToLowerInvariant();

        if (!AllowedExtensions.Contains(extension))
            throw new ArgumentException("Only PDF and DOCX files are allowed.");

        byte[] signature = new byte[5];

        await using var validationStream = file.OpenReadStream();

        var bytesRead = await validationStream.ReadAsync(
            signature.AsMemory(0, signature.Length)
        );

        bool isValidFile = extension switch
        {
            ".pdf" => bytesRead >= 5 &&
                      Encoding.ASCII.GetString(signature) == "%PDF-",

            ".docx" => bytesRead >= 4 &&
                      signature[0] == 0x50 &&
                      signature[1] == 0x4B &&
                      signature[2] == 0x03 &&
                      signature[3] == 0x04,

            _ => false
        };

        if (!isValidFile)         
            throw new ArgumentException("Invalid file content.");        

        Directory.CreateDirectory(_storagePath);

        var storedFileName = $"{Guid.NewGuid()}{extension}";
        var fullPath = Path.Combine(_storagePath, storedFileName);

        await using (var stream = new FileStream(fullPath, FileMode.CreateNew))
        {
            await file.CopyToAsync(stream);
        }

        var relativePath = Path.Combine("Storage", "Resumes", storedFileName);

        return (relativePath, storedFileName);
    }

    public string GetFullPath(string relativePath)
    {
        return Path.Combine(
            _storagePath,
            Path.GetFileName(relativePath)
        );
    }

    public void Delete(string relativePath)
    {
        var fullPath = Path.Combine(
            _storagePath,
            Path.GetFileName(relativePath)
        );

        if (File.Exists(fullPath))
            File.Delete(fullPath);
    }
}