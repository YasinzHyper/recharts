import{r as f,R as e}from"./iframe-BwxvmasO.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DhmFSBg4.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-OeoehqgX.js";import{C as k}from"./ComposedChart-CFAnQ3wF.js";import{X as K}from"./XAxis-BE3XbI2t.js";import{L as v}from"./Legend-BL3z2JaE.js";import{B as a}from"./Bar-DorLjWTd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CSLOXKWX.js";import"./get-DkFe6FfX.js";import"./Label-BW4W5TrR.js";import"./Text-BlS1f3Tv.js";import"./ZIndexLayer-CW1pZUa9.js";import"./index-BhDrJ4K3.js";import"./index-BL-z77cI.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DD75-Mzh.js";import"./redux-toolkit.esm-BBiklDFK.js";import"./axisSelectors-BJvmYUuP.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Cd_oZKbl.js";import"./tags-1ets24TJ.js";import"./Layer-SKlGMdyM.js";import"./types-CYNM6gIW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DoxxjD6a.js";import"./index-Di7gJeAy.js";import"./index-C3Ung9a5.js";import"./RechartsWrapper-5BbnX7px.js";import"./index-C8uSausM.js";import"./fillDefinitions-Bu4UiI3a.js";import"./CartesianChart-B31uQ8c8.js";import"./chartDataContext-FQ3vTSri.js";import"./CategoricalChart-MgyvOtv8.js";import"./Symbols-BdxM18WG.js";import"./symbol-B3mOho1i.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CKwCDeMV.js";import"./Rectangle-Biah5BBS.js";import"./useAnimationId-B4wb4ruk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CRkNUe-Q.js";import"./tooltipContext-D7PXR7vi.js";import"./ErrorBarContext-Aw4ut3Zt.js";import"./activeStyles-SH6DOaRh.js";import"./SetGraphicalItem-CzQzu6b3.js";import"./getZIndexFromUnknown-C_SJZcbL.js";import"./useEffectiveDataKey-DHTNAmJD.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
