import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Project } from '../../projects/entities/project.entity'; // Adjust path if needed

@Entity('release_notes') // Names the table "release_notes" in MySQL
export class ReleaseNote {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'text' })
  rawInput: string;

  @Column({ type: 'text' })
  generatedMarkdown: string;

  @Column({ type: 'varchar', length: 50 })
  tone: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  // Set up the relation: Many release notes belong to One project
  @ManyToOne(() => Project, (project) => project.releaseNotes, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'projectId' }) // Explicitly names the foreign key column in MySQL
  project: Project;
}
