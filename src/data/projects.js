import sortnestPreview from '../assets/images/projects/sortnest-preview.png'
import lendLoopPreview from '../assets/images/projects/lendloop-preview.png'
import forkRepoAutoFetchPreview from '../assets/images/projects/fork-repo-auto-fetch-preview.png'

export const projects = [
  {
    title: 'SORTNEST',
    description: 'A local PowerShell tool that sorts loose Downloads files and folders into tidy categories, with preview and undo.',
    image: sortnestPreview,
    repoLink: 'https://github.com/Shaurya-Singhal-2006/SortNest'
  },
  {
    title: 'FORK SYNC',
    description: 'Generate a GitHub Actions workflow to sync your fork with upstream, on a schedule or on demand. Choose the source repository and branch.',
    image: forkRepoAutoFetchPreview,
    demoLink: 'https://shaurya-singhal-2006.github.io/FORK-REPO-AUTO-FETCH/',
    repoLink: 'https://github.com/Shaurya-Singhal-2006/FORK-REPO-AUTO-FETCH'
  },
  {
    title: 'LENDLOOP',
    description: 'A community lending app for apartments, hostels, offices, and colleges. Share items, borrow from neighbours, or post requests on a Wanted board.',
    image: lendLoopPreview,
    status: 'In progress'
  }
]
