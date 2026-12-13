using System.Security.Cryptography;

namespace CareerPilot.API.Helpers;

public static class RefreshTokenHelper
{
    public static string GenerateToken()
    {
        byte[] randomBytes = RandomNumberGenerator.GetBytes(64);

        return Convert.ToBase64String(randomBytes);
    }

    public static string HashToken(string token)
    {
        byte[] hashBytes = SHA256.HashData(
            System.Text.Encoding.UTF8.GetBytes(token)
        );

        return Convert.ToBase64String(hashBytes);
    }
}