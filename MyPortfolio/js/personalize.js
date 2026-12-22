(() => {
  'use strict';
  const name = 'Bhanu Pratap Singh Bisht';
  const email = 'bhanupratap.techfeature@gmail.com';
  const linkedin = 'https://www.linkedin.com/in/bhanu-pratap-singh-bisht-1a5960298/';

  document.title = 'Bhanu Pratap Singh Bisht | .NET Full Stack Developer';
  document.querySelector('meta[name="description"]').content = 'Bhanu Pratap Singh Bisht, Full Stack Developer specializing in .NET, Angular, React, SQL Server and enterprise applications.';
  document.querySelector('meta[property="og:title"]').content = 'Bhanu Pratap Singh Bisht | Full Stack Developer';
  document.querySelector('meta[property="og:description"]').content = '.NET, Angular, React, SQL Server and enterprise software development.';

  const replaceText = (find, replacement) => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => { node.nodeValue = node.nodeValue.replaceAll(find, replacement); });
  };
  replaceText('Vishal Kumar', name);
  replaceText('VK / 01', 'BP / 01');
  replaceText('VK.', 'BP.');

  document.querySelector('.brand-mark').innerHTML = 'BP<span>.</span>';
  document.querySelector('.brand-name').innerHTML = 'Bhanu<br><b>Bisht</b>';
  document.querySelector('.hero-copy h1 .name').textContent = 'Bhanu Pratap Singh Bisht.';
  document.querySelector('.hero-desc').innerHTML = '.NET Full Stack Developer with <strong>3.5 years</strong> of experience, specializing in ASP.NET Core, Angular, React, SQL Server and enterprise application development.';
  document.querySelector('.profile-top .subtle').textContent = 'BP / 01';
  const photo = document.querySelector('#profile-image');
  photo.alt = 'BP monogram placeholder for Bhanu Pratap Singh Bisht\'s photograph';
  document.querySelector('.profile-details h2').textContent = name;
  document.querySelector('.profile-details p').textContent = 'Full-stack software engineering · India';
  document.querySelector('.experience-badge strong').textContent = '3.5';
  document.querySelector('.experience-card .pill').textContent = 'JAN 2023 — PRESENT';
  document.querySelectorAll('[data-social="linkedin"]').forEach(link => { link.href = linkedin; link.target = '_blank'; link.rel = 'noopener noreferrer'; });
  document.querySelector('#email-display').textContent = email;
  document.querySelector('#email-display').href = 'mailto:' + email;

  const about = document.querySelector('.about-copy');
  about.querySelectorAll('p').forEach((p, index) => {
    const copy = [
      'I’m a Full Stack Developer based in Almora, Uttarakhand, building scalable, reliable and user-focused web applications with Angular, React, .NET Core, REST APIs and SQL Server.',
      'My work spans healthcare, HRMS, e-commerce, travel booking, ERP and event-management systems. I focus on reusable components, secure APIs, practical database design and maintainable software architecture.',
      'I use AI-assisted development thoughtfully for planning, debugging and test generation, then independently review and validate every change before delivery.'
    ];
    p.textContent = copy[index] || p.textContent;
  });
  const factValues = ['Full Stack Developer', 'Tech Feature Pvt. Ltd.', '3.5 years', 'Almora, Uttarakhand, India', 'Available on request', '.NET · Angular · React · SQL Server', 'Enterprise software & API engineering'];
  document.querySelectorAll('.facts dd').forEach((dd, index) => { dd.textContent = factValues[index]; });

  const cards = [...document.querySelectorAll('.project-card')];
  const setProject = (card, label, title, summary, tags, detail) => {
    card.querySelector('.project-label').innerHTML = '<span class="status-dot"></span>' + label;
    card.querySelector('h3').textContent = title;
    card.querySelector('.project-body > p').textContent = summary;
    card.querySelector('.tags').innerHTML = tags.map(tag => '<li>' + tag + '</li>').join('');
    card.querySelector('.case-content').innerHTML = detail;
  };
  setProject(cards[0], 'PROFESSIONAL · ENTERPRISE', 'ERP System', 'A modular enterprise platform for project, BOM, procurement, inventory and role-based operational workflows.', ['React 18', '.NET Core', 'Dapper', 'SQL Server', 'REST APIs'], '<h4>Project focus</h4><p>Connected project management, BOM handling, procurement workflows and stock operations in a maintainable full-stack application.</p><h4>Key contributions</h4><p>Developed modular ERP components and APIs, implemented role-based access, optimized SQL queries and collaborated through Git and Agile practices.</p><h4>Outcome</h4><p>Delivered integrated workflows that improve data accuracy and streamline operational coordination.</p>');
  setProject(cards.at(-1), 'PROFESSIONAL · EVENT TECHNOLOGY', 'Partyvite — Event Management Platform', 'A digital invitation and event-management platform with a canvas-based invitation editor, RSVP tracking and guest management.', ['Angular 18', '.NET Core', 'Dapper', 'SQL Server', 'Canvas'], '<h4>Project focus</h4><p>Help users create invitations, manage guests, track RSVPs and share event information from one responsive application.</p><h4>Key contributions</h4><p>Built reusable Angular components, dynamic event workflows, a canvas invitation editor and REST API integration for events, guests and RSVPs.</p><h4>Outcome</h4><p>Delivered a responsive event experience across desktop, tablet and mobile.</p>');
  document.querySelectorAll('#education, a[href="#education"]').forEach(el => el.remove());
  document.querySelector('.footer .brand-mark').innerHTML = 'BP<span>.</span>';
})();
