
using Microsoft.EntityFrameworkCore;
using CareerPilot.API.Models;
using CareerPilot.API.Data.SeedData;

namespace CareerPilot.API.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<AppUser> AppUsers { get; set; }

        public DbSet<UserRefreshToken> UserRefreshTokens { get; set; }

        public DbSet<Skill> Skills { get; set; }
        public DbSet<UserSkill> UserSkills { get; set; }
        public DbSet<Job> Jobs { get; set; }
        public DbSet<JobSkill> JobSkills { get; set; }
        public DbSet<JobMatch> JobMatches { get; set; }

        public DbSet<Resume> Resumes { get; set; }
        public DbSet<ResumeAnalysis> ResumeAnalyses { get; set; }

        public DbSet<InterviewTopic> InterviewTopics { get; set; }
        public DbSet<InterviewQuestion> InterviewQuestions { get; set; }
        public DbSet<InterviewSession> InterviewSessions { get; set; }
        public DbSet<InterviewAnswer> InterviewAnswers { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<UserRefreshToken>()
                .HasOne(rt => rt.User)
                .WithMany()
                .HasForeignKey(rt => rt.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<UserSkill>()
                .HasOne(us => us.User)
                .WithMany()
                .HasForeignKey(us => us.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<UserSkill>()
                .HasOne(us => us.Skill)
                .WithMany()
                .HasForeignKey(us => us.SkillId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<UserSkill>()
                .HasIndex(us => new { us.UserId, us.SkillId })
                .IsUnique();

            modelBuilder.Entity<JobSkill>()
                .HasKey(js => new { js.JobId, js.SkillId });

            modelBuilder.Entity<JobSkill>()
                .HasOne(js => js.Job)
                .WithMany(job => job.JobSkills)
                .HasForeignKey(js => js.JobId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<JobSkill>()
                .HasOne(js => js.Skill)
                .WithMany()
                .HasForeignKey(js => js.SkillId)
                .OnDelete(DeleteBehavior.Cascade);                

            modelBuilder.Entity<JobMatch>()
                .HasOne(jm => jm.User)
                .WithMany()
                .HasForeignKey(jm => jm.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<JobMatch>()
                .HasOne(jm => jm.Job)
                .WithMany()
                .HasForeignKey(jm => jm.JobId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Resume>()
                .HasOne(r => r.User)
                .WithMany()
                .HasForeignKey(r => r.UserId)
                .OnDelete(DeleteBehavior.Cascade);                

            modelBuilder.Entity<ResumeAnalysis>()
                .HasOne(ra => ra.Resume)
                .WithMany()
                .HasForeignKey(ra => ra.ResumeId)
                .OnDelete(DeleteBehavior.Cascade);

            // Interview Question -> Topic
            modelBuilder.Entity<InterviewQuestion>()
                .HasOne(q => q.Topic)
                .WithMany(t => t.Questions)
                .HasForeignKey(q => q.TopicId)
                .OnDelete(DeleteBehavior.Cascade);

            // Interview Session -> User
            modelBuilder.Entity<InterviewSession>()
                .HasOne(s => s.User)
                .WithMany()
                .HasForeignKey(s => s.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            // Interview Session -> Topic
            modelBuilder.Entity<InterviewSession>()
                .HasOne(s => s.Topic)
                .WithMany()
                .HasForeignKey(s => s.TopicId)
                .OnDelete(DeleteBehavior.Restrict);

            // Interview Answer -> Session
            modelBuilder.Entity<InterviewAnswer>()
                .HasOne(a => a.Session)
                .WithMany(s => s.Answers)
                .HasForeignKey(a => a.SessionId)
                .OnDelete(DeleteBehavior.Cascade);

            // Interview Answer -> Question
            modelBuilder.Entity<InterviewAnswer>()
                .HasOne(a => a.Question)
                .WithMany()
                .HasForeignKey(a => a.QuestionId)
                .OnDelete(DeleteBehavior.Restrict);

            SkillSeedData.Seed(modelBuilder);
            JobSeedData.Seed(modelBuilder);
            JobSkillSeedData.Seed(modelBuilder);
            InterviewSeedData.Seed(modelBuilder);

        }

    }
}
