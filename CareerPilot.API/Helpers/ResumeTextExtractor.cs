using UglyToad.PdfPig;
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Wordprocessing;

namespace CareerPilot.API.Helpers;

public class ResumeTextExtractor
{
    public string ExtractText(string filePath)
    {
        var extension = Path.GetExtension(filePath).ToLowerInvariant();

        return extension switch
        {
            ".pdf" => ExtractPdfText(filePath),
            ".docx" => ExtractDocxText(filePath),
            _ => throw new ArgumentException("Unsupported resume format.")
        };
    }

    private static string ExtractPdfText(string filePath)
    {
        using var document = PdfDocument.Open(filePath);

        return string.Join(
            Environment.NewLine,
            document.GetPages().Select(page => page.Text)
        );
    }

    private static string ExtractDocxText(string filePath)
    {
        using var document = WordprocessingDocument.Open(filePath, false);

        var body = document.MainDocumentPart?.Document?.Body;

        return body?.InnerText ?? string.Empty;
    }
}