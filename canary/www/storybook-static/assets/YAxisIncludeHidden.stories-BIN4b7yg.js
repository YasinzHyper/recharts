import{r as f,R as e}from"./iframe-CcEePqSu.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CRh5SOhM.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C_VyNKnN.js";import{C as k}from"./ComposedChart-CL8erpEq.js";import{X as K}from"./XAxis-rRwyNQ8k.js";import{L as v}from"./Legend-agy-3HU5.js";import{B as a}from"./Bar--YjzCR9M.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-COkVuhRE.js";import"./get-DkFe6FfX.js";import"./Label-BZlam6tx.js";import"./Text-BjZ7LmdH.js";import"./ZIndexLayer-G45q-AMU.js";import"./index-AuIt7XIe.js";import"./index-Ba1c99Yz.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-jJ0ntdA2.js";import"./redux-toolkit.esm-B2RNezjQ.js";import"./axisSelectors-WKPhvu9q.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CX90X9l2.js";import"./tags-1ets24TJ.js";import"./Layer-BigZplfN.js";import"./types-CgWUSjcX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-VcgoBlkJ.js";import"./index-sXFhK9tK.js";import"./index-CNpne7Tv.js";import"./RechartsWrapper-C2szdA75.js";import"./index-COuUats9.js";import"./fillDefinitions-BWz_jbDo.js";import"./CartesianChart-Dmso4iTL.js";import"./chartDataContext-D8I0Tk-b.js";import"./CategoricalChart-BQ-hdDnw.js";import"./Symbols-D3qmmJ5p.js";import"./symbol-DB4szznS.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B5E4zvyw.js";import"./Rectangle-efZFkjy9.js";import"./useAnimationId-C_ZrBJD8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BAZzAa_Y.js";import"./tooltipContext-DJt7Ne7q.js";import"./ErrorBarContext-Bi8E75tF.js";import"./activeStyles-BKTY356W.js";import"./SetGraphicalItem-BdRXsTk4.js";import"./getZIndexFromUnknown-C7_ZnMHJ.js";import"./useEffectiveDataKey-DZ7371m0.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
