import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { ReleaseNote } from '../../release-notes/entities/release-note.entity'; // Adjust path if needed

@Entity('projects') // Names the table "projects" in MySQL
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  // Set up the relation: One project can have Many release notes
  @OneToMany(() => ReleaseNote, (releaseNote) => releaseNote.project)
  releaseNotes: ReleaseNote[];
}
