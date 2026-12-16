import { GithubIcon, LinkedinIcon, LeetcodeIcon, GfgIcon, InstagramIcon } from './Icons';
import { profile } from '../data';

export const socials = [
    { name: 'GitHub', href: profile.github, Icon: GithubIcon, cls: 'github' },
    { name: 'LinkedIn', href: profile.linkedin, Icon: LinkedinIcon, cls: 'linkedin' },
    { name: 'LeetCode', href: profile.leetcode, Icon: LeetcodeIcon, cls: 'leetcode' },
    { name: 'GeeksforGeeks', href: profile.gfg, Icon: GfgIcon, cls: 'gfg' },
    { name: 'Instagram', href: profile.instagram, Icon: InstagramIcon, cls: 'instagram' },
];
