import{R as e}from"./iframe-C1M3DCUp.js";import{R as s}from"./zIndexSlice-Dh3qJ-Fy.js";import{C as p}from"./ComposedChart-CqYj5W7J.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-CpJjYU_D.js";import{X as d}from"./XAxis-W7UEM7nQ.js";import{Y as l}from"./YAxis-BvM30EjV.js";import{R as h}from"./ReferenceArea-CrlDo6zN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CXhOJQBw.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Gw4ZY02_.js";import"./index-DunHibtu.js";import"./index-DPzEfhsu.js";import"./RechartsWrapper-Br3nbNVu.js";import"./axisSelectors-DciNnxXW.js";import"./polarAxisSelectors-CB7tIuhW.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CrD9Lev1.js";import"./index-DuahfwJu.js";import"./renderedTicksSlice-B09cDpLa.js";import"./index-BUHiDChN.js";import"./fillDefinitions-Dwu1s7bA.js";import"./CartesianChart-VpbZ_LA7.js";import"./chartDataContext-yA50ly0e.js";import"./CategoricalChart-DRY0Mivt.js";import"./CartesianAxis-FUcYPZdL.js";import"./tags-1ets24TJ.js";import"./Layer-CeM8ROam.js";import"./Text-DP6bUmoK.js";import"./ZIndexLayer-DgXcg1Os.js";import"./Label-Cw43wTuR.js";import"./types-CSjZeOj5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-MNhjiten.js";import"./useAnimationId-DdDyYYJA.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <ReferenceArea x1="Page B" x2="Page E" y1={1890} y2={-1000} stroke="red" strokeOpacity={0.3} ifOverflow="extendDomain" />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1900')).toBeInTheDocument();
    expect(await findByText('-950')).toBeInTheDocument();
  }
}`,...(i=(a=t.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};export{t as IfOverflow,re as __namedExportsOrder,te as default};
