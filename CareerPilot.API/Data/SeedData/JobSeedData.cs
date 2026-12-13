
using Microsoft.EntityFrameworkCore;
using CareerPilot.API.Models;

namespace CareerPilot.API.Data.SeedData;

public static class JobSeedData
{
    public static void Seed(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Job>().HasData(
            new Job { Id = 1, Title = ".NET Developer", CompanyName = "Tech Solutions", Description = "Develop applications using C#, ASP.NET Core, EF Core and SQL.", EmploymentType = "Full-Time", Location = "Noida, Uttar Pradesh", CreatedAt = new DateTime(2026, 12, 12) },
            new Job { Id = 2, Title = "Java Developer", CompanyName = "CodeWorks", Description = "Build backend applications using Java, OOP and SQL.", EmploymentType = "Full-Time", Location = "Bengaluru, Karnataka", CreatedAt = new DateTime(2026, 12, 12) },
            new Job { Id = 3, Title = "Frontend Developer", CompanyName = "WebTech", Description = "Build responsive web applications using Angular, JavaScript, HTML and CSS.", EmploymentType = "Full-Time", Location = "Pune, Maharashtra", CreatedAt = new DateTime(2026, 12, 12) },
            new Job { Id = 4, Title = "Python Developer", CompanyName = "DataSoft", Description = "Develop applications and backend services using Python and SQL.", EmploymentType = "Internship", Location = "Lucknow, Uttar Pradesh", CreatedAt = new DateTime(2026, 12, 12) },
            new Job { Id = 5, Title = "Full Stack Developer", CompanyName = "InnovateX", Description = "Develop frontend and backend applications using Angular and REST APIs.", EmploymentType = "Full-Time", Location = "Hyderabad, Telangana", CreatedAt = new DateTime(2026, 12, 12) },
            new Job { Id = 6, Title = "ASP.NET Core Developer", CompanyName = "CloudNova", Description = "Develop REST APIs using ASP.NET Core, C# and Entity Framework Core.", EmploymentType = "Full-Time", Location = "Remote", CreatedAt = new DateTime(2026, 12, 12) },
            new Job { Id = 7, Title = "Backend Developer Intern", CompanyName = "ByteCraft", Description = "Assist in developing backend services using C#, SQL and REST APIs.", EmploymentType = "Internship", Location = "Noida, Uttar Pradesh", CreatedAt = new DateTime(2026, 12, 12) },
            new Job { Id = 8, Title = "Angular Developer", CompanyName = "PixelWorks", Description = "Create interactive web interfaces using Angular, TypeScript and CSS.", EmploymentType = "Contract", Location = "Delhi, India", CreatedAt = new DateTime(2026, 12, 12) },
            new Job { Id = 9, Title = "Software Engineer", CompanyName = "NextGen Systems", Description = "Develop software applications using OOP, Java and database technologies.", EmploymentType = "Full-Time", Location = "Bengaluru, Karnataka", CreatedAt = new DateTime(2026, 12, 12) },
            new Job { Id = 10, Title = "SQL Developer", CompanyName = "DataBridge", Description = "Write SQL queries, manage relational databases and optimize database operations.", EmploymentType = "Part-Time", Location = "Lucknow, Uttar Pradesh", CreatedAt = new DateTime(2026, 12, 12) },
            new Job { Id = 11, Title = "C# Developer Intern", CompanyName = "DevSphere", Description = "Work on C# programming, OOP concepts and ASP.NET Core applications.", EmploymentType = "Internship", Location = "Pune, Maharashtra", CreatedAt = new DateTime(2026, 12, 12) },
            new Job { Id = 12, Title = "API Developer", CompanyName = "AppForge", Description = "Design and develop RESTful APIs using .NET and SQL databases.", EmploymentType = "Contract", Location = "Remote", CreatedAt = new DateTime(2026, 12, 12) },
            new Job { Id = 13, Title = "Junior Java Developer", CompanyName = "LogicTree", Description = "Implement backend features using Java, collections and SQL.", EmploymentType = "Full-Time", Location = "Hyderabad, Telangana", CreatedAt = new DateTime(2026, 12, 12) },
            new Job { Id = 14, Title = "Web Developer Intern", CompanyName = "CreativeByte", Description = "Build web pages using HTML, CSS, JavaScript and Angular.", EmploymentType = "Internship", Location = "Delhi, India", CreatedAt = new DateTime(2026, 12, 12) },
            new Job { Id = 15, Title = "Python Backend Developer", CompanyName = "AIWorks", Description = "Build backend services and database integrations using Python and SQL.", EmploymentType = "Full-Time", Location = "Remote", CreatedAt = new DateTime(2026, 12, 12) },
            new Job { Id = 16, Title = "Database Developer", CompanyName = "QueryLabs", Description = "Design database structures and write optimized SQL queries.", EmploymentType = "Contract", Location = "Noida, Uttar Pradesh", CreatedAt = new DateTime(2026, 12, 12) },
            new Job { Id = 17, Title = "Junior .NET Developer", CompanyName = "SoftEdge", Description = "Develop and maintain applications using C#, ASP.NET Core and EF Core.", EmploymentType = "Full-Time", Location = "Lucknow, Uttar Pradesh", CreatedAt = new DateTime(2026, 12, 12) },
            new Job { Id = 18, Title = "Java Developer Intern", CompanyName = "TechOrbit", Description = "Learn and implement Java, OOP and database programming.", EmploymentType = "Internship", Location = "Bengaluru, Karnataka", CreatedAt = new DateTime(2026, 12, 12) },
            new Job { Id = 19, Title = "Software Developer", CompanyName = "CodeMatrix", Description = "Work on software development using C#, SQL and REST APIs.", EmploymentType = "Part-Time", Location = "Pune, Maharashtra", CreatedAt = new DateTime(2026, 12, 12) },
            new Job { Id = 20, Title = "Full Stack Developer Intern", CompanyName = "BuildStack", Description = "Assist with frontend and backend development using Angular and APIs.", EmploymentType = "Internship", Location = "Remote", CreatedAt = new DateTime(2026, 12, 12) }
        );
    }
}
